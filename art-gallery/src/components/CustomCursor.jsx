import { useEffect, useRef, useState } from 'react'

// Custom cursor: a small gold dot + trailing ring. Expands and labels "View"
// when hovering elements tagged with data-cursor="view".
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hoverView, setHoverView] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches)
  }, [])

  useEffect(() => {
    if (isTouch) return
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0

    const move = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`
        dotRef.current.style.top = `${mouseY}px`
      }
      const el = document.elementFromPoint(mouseX, mouseY)
      const target = el?.closest('[data-cursor="view"]')
      setHoverView(!!target)
    }

    let raf
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`
        ringRef.current.style.top = `${ringY}px`
      }
      raf = requestAnimationFrame(animateRing)
    }

    window.addEventListener('mousemove', move)
    raf = requestAnimationFrame(animateRing)
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [isTouch])

  if (isTouch) return null

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div
        ref={ringRef}
        className="cursor-ring flex items-center justify-center font-mono-alt text-[10px] tracking-widest uppercase"
        style={{
          width: hoverView ? 72 : 40,
          height: hoverView ? 72 : 40,
          background: hoverView ? 'rgba(212,175,55,0.15)' : 'transparent',
          borderColor: hoverView ? '#D4AF37' : 'rgba(212,175,55,0.6)',
          color: '#D4AF37',
        }}
      >
        {hoverView && 'View'}
      </div>
    </>
  )
}
