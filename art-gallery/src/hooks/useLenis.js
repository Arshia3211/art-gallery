import { useEffect } from 'react'
import Lenis from 'lenis'

// Sets up buttery smooth scrolling for the whole app, and makes in-page
// anchor links (Navbar, "Explore Gallery", footer nav) glide via Lenis
// instead of jumping natively. Respects prefers-reduced-motion.
export default function useLenis() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = window.matchMedia('(pointer: coarse)').matches

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      lerp: 0.1,
      smoothWheel: !prefersReducedMotion,
      // Native touch scrolling feels better on phones than a simulated one —
      // only smooth the wheel on desktop/trackpad input.
      syncTouch: false,
      touchMultiplier: isTouch ? 1 : 1.5,
      wheelMultiplier: 1,
    })

    let raf
    function loop(time) {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // Intercept clicks on in-page anchors (href="#section") so the navbar,
    // hero CTA, and footer links scroll smoothly via Lenis instead of
    // snapping instantly with the browser's default anchor jump.
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return
      const id = anchor.getAttribute('href')
      if (!id || id === '#') return
      const target = document.querySelector(id)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: -72, duration: 1.2 })
    }
    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])
}
