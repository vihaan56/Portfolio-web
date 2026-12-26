import { useEffect } from 'react'
import { animate } from 'framer-motion'

// Animate only explicit chapter jumps. Wheel, touch and keyboard scrolling stay native.
export function useChapterNavigation() {
  useEffect(() => {
    // React mounts the section targets after the initial fragment lookup.
    const initial = document.getElementById(location.hash.slice(1))
    if (initial?.matches('main > section')) {
      window.scrollTo({top:Math.max(0,initial.offsetTop-86),behavior:'instant'})
    }
    let transition
    const cancel = () => transition?.stop()
    const navigate = event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey) return
      const link = event.target.closest('a[href^="#"]')
      if (!link || link.classList.contains('skip-link')) return
      const section = document.getElementById(link.hash.slice(1))
      if (!section) return
      event.preventDefault()
      cancel()
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      const start = window.scrollY
      const end = Math.max(0, section.getBoundingClientRect().top + start - 86)
      const move = top => window.scrollTo({top,behavior:'instant'})
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        move(end)
        return
      }
      transition = animate(start,end,{
        duration: Math.min(1.85,.65+Math.abs(end-start)/5000),
        ease:[.42,0,.22,1], onUpdate:move,
      })
    }
    const interruptions = ['wheel','touchstart','keydown','pointerdown','popstate']
    interruptions.forEach(name=>window.addEventListener(name,cancel,{passive:true}))
    document.addEventListener('click',navigate)
    return ()=>{
      cancel()
      interruptions.forEach(name=>window.removeEventListener(name,cancel))
      document.removeEventListener('click',navigate)
    }
  },[])
}
