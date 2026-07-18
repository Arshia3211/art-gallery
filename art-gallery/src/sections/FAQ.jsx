import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiPlus } from 'react-icons/hi'
import { useGallery } from '../context/GalleryContext.jsx'
import { fadeUp } from '../utils/animations.js'

// Accordion FAQ — only one item open at a time, animated height + rotate icon.
export default function FAQ() {
  const { faqs } = useGallery()
  const [openId, setOpenId] = useState(null)

  // Default the first item open once FAQ data (local or API) is available.
  useEffect(() => {
    if (openId === null && faqs.length) setOpenId(faqs[0].id)
  }, [faqs, openId])

  return (
    <section id="faq" className="relative py-32 px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow mb-4 block">Questions</span>
          <h2 className="font-display text-5xl md:text-6xl text-white">Frequently Asked</h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id
            return (
              <motion.div
                key={faq.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="glass rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between text-left px-6 py-5"
                >
                  <span className="font-display text-xl text-white/90">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gold text-2xl shrink-0 ml-4"
                  >
                    <HiPlus />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="px-6"
                    >
                      <p className="text-white/55 leading-relaxed pb-6">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
