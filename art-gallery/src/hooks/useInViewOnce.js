import { useRef } from 'react'
import { useInView } from 'framer-motion'

// Convenience hook: returns [ref, inView] and only triggers once.
export default function useInViewOnce(options = { once: true, margin: '-100px' }) {
  const ref = useRef(null)
  const inView = useInView(ref, options)
  return [ref, inView]
}
