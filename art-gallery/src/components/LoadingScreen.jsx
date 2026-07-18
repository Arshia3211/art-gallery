import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Elegant loading screen: logo draw-in + progress counter, then fades into the site.
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + Math.random() * 18, 100)
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => setDone(true), 400)
          setTimeout(() => onComplete?.(), 1100)
        }
        return next
      })
    }, 180)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[999] bg-void-950 flex flex-col items-center justify-center"
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.35em' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl md:text-6xl text-gradient-gold mb-8"
          >
            LUMEN
          </motion.div>
          <div className="w-56 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gold"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <p className="mt-4 font-mono-alt text-xs tracking-[0.3em] text-white/40">
            {Math.floor(progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
