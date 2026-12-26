// The recipient is fixed in Vercel. Never accept a destination from the browser.
export default async function contact(req, res) {
  res.setHeader('Cache-Control','no-store')
  const fail = (status,error) => res.status(status).json({error})
  const recipient = process.env.CONTACT_RECIPIENT?.trim()
  const key = process.env.RESEND_API_KEY?.trim()
  if (req.method === 'GET') return res.status(200).json({available:Boolean(recipient && key)})
  if (req.method !== 'POST') {
    res.setHeader('Allow','GET, POST')
    return fail(405,'method')
  }
  if (!req.headers['content-type']?.startsWith('application/json')) return fail(415,'format')
  if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403,'origin')
  const { name, email, message, website } = req.body || {}
  if (website || ![name,email,message].every(value=>typeof value==='string')
    || name.trim().length<2 || name.length>100 || /[\r\n]/.test(name)
    || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || message.trim().length<10 || message.length>4000) return fail(400,'fields')

  if (!recipient || !key) return fail(503,'unconfigured')
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method:'POST',
      headers:{'Content-Type':'application/json', Authorization:'Bearer '+key},
      body:JSON.stringify({
        from:process.env.CONTACT_FROM || 'Digital Core <onboarding@resend.dev>',
        to:[recipient],
        reply_to:email.trim(),
        subject:'Portfolio inquiry from '+name.trim(),
        text:['Name: '+name.trim(),'Email: '+email.trim(),'',message.trim()].join('\n'),
      }),
      signal:AbortSignal.timeout(10000),
    })
    const data=await response.json()
    if(!response.ok || typeof data.id!=='string' || !data.id) return fail(502,'unconfirmed')
    return res.status(202).json({accepted:true})
  } catch {
    return fail(502,'unconfirmed')
  }
}
