import { test } from 'node:test'
import assert from 'node:assert/strict'
import contact from '../api/contact.js'

const fields={name:'Test sender',email:'sender@example.org',message:'Example inquiry.'}
async function submit(body=fields){
  const res={
    setHeader(){},
    status(value){this.code=value;return this},
    json(value){return [this.code,value]},
  }
  return contact({method:'POST',headers:{'content-type':'application/json'},body},res)
}

test('rejects invalid fields and automated submissions',async()=>{
  for(const invalid of [{email:'invalid'},{message:'short'},{website:'bot'},{name:'a\nb'}]){
    assert.equal((await submit({...fields,...invalid}))[0],400)
  }
})

test('requires configuration and positive provider acknowledgement',async t=>{
  const originalKey=process.env.RESEND_API_KEY
  delete process.env.RESEND_API_KEY
  const original=process.env.CONTACT_RECIPIENT
  t.after(()=>{
    if(originalKey===undefined) delete process.env.RESEND_API_KEY
    else process.env.RESEND_API_KEY=originalKey
    if(original===undefined) delete process.env.CONTACT_RECIPIENT
    else process.env.CONTACT_RECIPIENT=original
  })
  delete process.env.CONTACT_RECIPIENT
  assert.equal((await submit())[0],503)
  process.env.CONTACT_RECIPIENT='inbox@example.org'
  assert.equal((await submit())[0],503)
  process.env.RESEND_API_KEY='test-key'
  const provider=t.mock.method(globalThis,'fetch',async()=>{throw new Error('timeout')})
  assert.equal((await submit())[0],502)
  for(const reply of [{error:'invalid key'},{id:''},{}]){
    provider.mock.mockImplementation(async()=>Response.json(reply))
    assert.equal((await submit())[0],502)
  }
  provider.mock.mockImplementation(async()=>Response.json({id:'test-message'}))
  assert.deepEqual(await submit({...fields,to:'other@example.org'}),[202,{accepted:true}])
  const [url,options]=provider.mock.calls.at(-1).arguments
  assert.equal(url,'https://api.resend.com/emails')
  assert.deepEqual(JSON.parse(options.body).to,['inbox@example.org'])
  assert.equal(JSON.parse(options.body).reply_to,fields.email)
})
