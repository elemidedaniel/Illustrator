import { Link, NavLink } from 'react-router-dom'
import { profile } from '../data/profile.js'

export default function Header() {
  return (
    <header className="border-b border-line">
      <div className="container-page flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6">
        <Link to="/" className="font-display text-xl font-medium">{profile.name}</Link>
        <nav aria-label="Main" className="flex gap-6">
          {['Work', 'About', 'Contact'].map((label) => (
            <NavLink key={label} to={`/${label.toLowerCase()}`} className={({ isActive }) => `py-1 font-medium transition-colors hover:text-ink ${isActive ? 'text-ink' : 'text-mute'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
