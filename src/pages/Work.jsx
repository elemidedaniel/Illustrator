import { useSearchParams } from 'react-router-dom'
import ProjectGrid from '../components/ProjectGrid.jsx'
import { categories, projects } from '../data/projects.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Work() {
  usePageMeta('Work', 'All illustration projects by Elemide Daniel.')
  // The filter lives in the address, so it survives Back and can be shared.
  const [params, setParams] = useSearchParams()
  const active = categories.includes(params.get('category')) ? params.get('category') : 'All'
  const items = projects.filter((p) => active === 'All' || p.category === active)

  return (
    <div className="container-page py-12 sm:py-16">
      <h1 className="text-4xl sm:text-5xl">Work</h1>
      <div role="group" aria-label="Filter by category" className="my-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={c === active} onClick={() => setParams(c === 'All' ? {} : { category: c }, { replace: true, preventScrollReset: true })}
            className="rounded-full border border-line px-5 py-2 text-sm font-medium hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{items.length} projects shown</p>
      <ProjectGrid items={items} />
    </div>
  )
}
