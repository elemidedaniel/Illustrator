import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'

export default function NotFound() {
  usePageMeta('Not found')
  return (
    <div className="container-page py-24">
      <h1 className="text-4xl">That page isn’t here.</h1>
      <Link to="/work" className="mt-6 inline-block underline underline-offset-4">Browse the work</Link>
    </div>
  )
}
