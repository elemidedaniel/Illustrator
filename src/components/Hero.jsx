import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Picture from './Picture.jsx'
import { projects } from '../data/projects.js'

const plates = ['transformer', 'keypad', 'chest-press', 'voltage-regulator'].map((slug) => projects.find((p) => p.slug === slug))

const rise = (delay) => ({ initial: { opacity: 0.001, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.55, ease: 'easeOut' } })

export default function Hero() {
  const [active, setActive] = useState(0)
  const plate = plates[active]

  return (
    <section className="drafting border-b border-line">
      <div className="container-page grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="min-w-0">
          <motion.p {...rise(0)} className="text-sm font-semibold text-accent">Technical illustrator · Lagos, working remotely</motion.p>
          <motion.h1 {...rise(0.08)} className="mt-4 text-[clamp(2.8rem,6.4vw,5.2rem)] leading-[1.02]">
            Illustration that shows how things <em className="text-accent">work.</em>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-6 max-w-[46ch] text-lg text-mute">
            Assembly guides, exploded views and product drawings that make complicated things easy to follow.
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap gap-3">
            <Link to="/work" className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white hover:bg-accent">
              View the work <ArrowRight size={16} aria-hidden />
            </Link>
            <Link to="/contact" className="rounded-full border border-ink bg-white px-7 py-3.5 text-sm font-semibold hover:border-accent hover:text-accent">
              Start a project
            </Link>
          </motion.div>
          <motion.dl {...rise(0.32)} className="mt-11 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
            {[['4 years', 'freelance illustration'], [`${projects.length} projects`, 'on this site']].map(([big, small]) => (
              <div key={small} className="flex flex-col-reverse">
                <dt className="text-sm text-mute">{small}</dt>
                <dd className="font-display text-3xl">{big}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* A drawing sheet: the artwork, then a title block like the one on a technical drawing. */}
        <motion.div {...rise(0.2)} className="min-w-0">
          <div className="border border-ink bg-white p-2 shadow-[10px_10px_0_0_var(--color-line)]">
            <Link to={`/work/${plate.slug}`} className="group block border border-line">
              <div className="relative aspect-[4/3]">
                <AnimatePresence initial={false}>
                  <motion.div key={plate.slug} className="absolute inset-0 p-5" initial={{ opacity: 0.001, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <Picture name={plate.images[0]} thumb eager alt={plate.title} className="size-full object-contain" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="grid grid-cols-[1fr_auto_auto] border-t border-line text-sm">
                <span className="truncate px-4 py-3 font-display text-lg">{plate.title}</span>
                <span className="border-l border-line px-4 py-3.5 tabular-nums text-mute">{active + 1} of {plates.length}</span>
                <span className="flex items-center border-l border-line px-4 group-hover:bg-ink group-hover:text-white"><ArrowUpRight size={18} aria-hidden /></span>
              </div>
            </Link>
          </div>
          <div role="group" aria-label="Choose a featured drawing" className="mt-6 grid grid-cols-4 gap-3">
            {plates.map((p, i) => (
              <button key={p.slug} type="button" aria-pressed={i === active} aria-label={p.title} onClick={() => setActive(i)}
                className="aspect-[4/3] border border-line bg-white p-1.5 hover:border-ink aria-pressed:border-accent aria-pressed:ring-1 aria-pressed:ring-accent">
                <Picture name={p.images[0]} thumb eager alt="" className="size-full object-contain" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
