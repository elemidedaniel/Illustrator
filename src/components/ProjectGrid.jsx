import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Picture from './Picture.jsx'

export default function ProjectGrid({ items, large = false }) {
  return (
    <ul className={`grid gap-x-7 gap-y-10 ${large ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
      {items.map((p, i) => (
        <motion.li key={p.slug} layout initial={{ opacity: 0.001, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 6) * 0.05 }}>
          <Link to={`/work/${p.slug}`} className="group block">
            <div className="aspect-[4/3] overflow-hidden border border-line p-4 transition-colors group-hover:border-ink">
              <Picture name={p.images[0]} thumb eager={i < 2} alt="" className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.025]" />
            </div>
            <span className="mt-4 block font-display text-xl font-medium">{p.title}</span>
            <span className="text-sm text-mute">{p.category}</span>
          </Link>
        </motion.li>
      ))}
    </ul>
  )
}
