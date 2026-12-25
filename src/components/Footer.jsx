import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="container-page flex flex-wrap justify-between gap-3 py-7 text-sm text-mute">
        <p>© {new Date().getFullYear()} {profile.name}. {profile.location}.</p>
        <ul className="flex gap-5">
          {profile.links.map((l) => (
            <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer" className="hover:text-ink">{l.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
