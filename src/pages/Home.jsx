import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import ProjectGrid from '../components/ProjectGrid.jsx'
import { projects } from '../data/projects.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Home() {
  usePageMeta('', 'Technical illustration, assembly guides, product art and characters by Elemide Daniel, Lagos.')
  return (
    <>
      <Hero />
      <section className="container-page pt-16">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-3xl sm:text-4xl">Selected work</h2>
          <Link to="/work" className="underline underline-offset-4">See all {projects.length} projects</Link>
        </div>
        <ProjectGrid items={projects.filter((p) => p.featured)} large />
      </section>
    </>
  )
}
