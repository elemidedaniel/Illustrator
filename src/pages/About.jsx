import { Link } from 'react-router-dom'
import Picture from '../components/Picture.jsx'
import { profile } from '../data/profile.js'
import usePageMeta from '../hooks/usePageMeta.js'

export default function About() {
  usePageMeta('About', 'About Elemide Daniel, an illustrator in Lagos, Nigeria.')
  return (
    <div className="container-page grid gap-12 py-12 sm:py-20 md:grid-cols-[3fr_2fr]">
      <div>
        <h1 className="text-4xl sm:text-5xl">About</h1>
        {profile.bio.map((text) => <p key={text} className="mt-6 max-w-[58ch] text-lg text-mute">{text}</p>)}
        {profile.tools.length > 0 && (
          <>
            <h2 className="mt-10 text-2xl">Tools</h2>
            <p className="mt-3 text-mute">{profile.tools.join(', ')}</p>
          </>
        )}
        <Link to="/contact" className="mt-9 inline-block underline underline-offset-4">Get in touch</Link>
      </div>
      <Picture name="portrait-1" eager alt="Illustrated portrait study in black and white" className="h-auto w-full max-w-sm border border-line" />
    </div>
  )
}
