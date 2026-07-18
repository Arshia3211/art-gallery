import { motion } from 'framer-motion'
import { FaInstagram, FaTwitter, FaPinterestP, FaBehance } from 'react-icons/fa'
import { fadeUp, staggerContainer } from '../utils/animations.js'

const nav = [
  { label: 'Gallery', href: '#featured' },
  { label: 'Categories', href: '#categories' },
  { label: 'Exhibition', href: '#exhibition' },
  { label: 'Artists', href: '#artists' },
  { label: 'FAQ', href: '#faq' },
]

const socials = [
  { icon: FaInstagram, href: '#' },
  { icon: FaTwitter, href: '#' },
  { icon: FaPinterestP, href: '#' },
  { icon: FaBehance, href: '#' },
]

export default function Footer() {
  return (
    <footer id="footer" className="relative pt-24 pb-10 px-6 md:px-10 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-gold-glow opacity-40 pointer-events-none" />
      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative max-w-7xl mx-auto"
      >
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <motion.div variants={fadeUp}>
            <span className="font-display text-3xl text-gradient-gold">LUMEN</span>
            <p className="text-white/50 mt-4 max-w-xs leading-relaxed">
              A digital sanctuary for artists and collectors — art beyond reality, curated for the modern eye.
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h4 className="section-eyebrow mb-5">Navigate</h4>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-white/60 hover:text-gold transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <h4 className="section-eyebrow mb-5">Connect</h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  data-cursor="view"
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-white/70 hover:text-gold hover:border-gold/50 transition-colors"
                  aria-label="Social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-8"
        />

        <motion.div variants={fadeUp} className="flex flex-col md:flex-row justify-between items-center gap-4 font-mono-alt text-xs text-white/40 tracking-wide">
          <p>© {new Date().getFullYear()} LUMEN Gallery. All artworks are property of their respective artists.</p>
          <p>Crafted with light, glass, and motion.</p>
        </motion.div>
      </motion.div>
    </footer>
  )
}
