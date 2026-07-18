import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const left = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const x = useSpring(left, { stiffness: 120, damping: 28, restDelta: 0.001 })

  return (
    <div className="fixed top-0 left-0 right-0 h-2 pointer-events-none z-[60]">
      <div className="relative h-full bg-white/5">
        <motion.span
          className="absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-gold shadow-lg"
          style={{ left: x }}
        />
      </div>
    </div>
  )
}
