import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Picture from '../components/Picture.jsx'
import Lightbox from '../components/Lightbox.jsx'
import NotFound from './NotFound.jsx'
import { projects } from '../data/projects.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Project() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const [open, setOpen] = useState(null)
  useEffect(() => setOpen(null), [slug])
  usePageMeta(project?.title ?? 'Not found', project?.summary)

  if (!project) return <NotFound />

  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const details = [['Client', project.client], ['Role', project.role], ['Tools', project.tools]].filter(([, value]) => value)

  return (
    <article className="container-page py-10 sm:py-14">
      <Link to="/work" className="inline-flex items-center gap-2 text-sm text-mute hover:text-ink"><ArrowLeft size={16} aria-hidden /> All work</Link>
      <p className="mt-8 text-sm text-mute">{project.category}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{project.title}</h1>
      <p className="mt-5 max-w-[60ch] text-mute">{project.summary}</p>
      {details.length > 0 && (
        <dl className="mt-7 flex flex-wrap gap-x-12 gap-y-4">
          {details.map(([label, value]) => (
            <div key={label}><dt className="text-sm text-mute">{label}</dt><dd className="font-medium">{value}</dd></div>
          ))}
        </dl>
      )}
      <div className="mt-10 grid gap-7">
        {project.images.map((name, i) => (
          <button key={name} type="button" onClick={() => setOpen(i)} aria-label={`View ${project.title}, image ${i + 1}, full size`} className="flex cursor-zoom-in justify-center border border-line p-3 hover:border-ink sm:p-8">
            <Picture name={name} eager={i === 0} alt={`${project.title}, image ${i + 1}`} className="h-auto max-h-[820px] w-auto max-w-full object-contain" />
          </button>
        ))}
      </div>
      <nav aria-label="Projects" className="mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-7 font-display text-lg">
        <Link to={`/work/${previous.slug}`} className="inline-flex items-center gap-2 hover:text-accent"><ArrowLeft size={18} aria-hidden /> {previous.title}</Link>
        <Link to={`/work/${next.slug}`} className="inline-flex items-center gap-2 hover:text-accent">{next.title} <ArrowRight size={18} aria-hidden /></Link>
      </nav>
      {open !== null && <Lightbox images={project.images} index={open} title={project.title} onChange={setOpen} onClose={() => setOpen(null)} />}
    </article>
  )
}
