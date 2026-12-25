import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import BriefForm from '../components/BriefForm.jsx'
import { profile } from '../data/profile.js'
import usePageMeta from '../hooks/usePageMeta.js'

function Line({ icon: Icon, label, value, href, copyValue }) {
  const [copied, setCopied] = useState(false)
  const external = href.startsWith('http')

  async function copy() {
    try {
      await navigator.clipboard.writeText(copyValue)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <li className="flex items-center gap-3 border-b border-line py-5">
      <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })} className="group flex min-w-0 flex-1 items-center gap-4">
        <span className="rounded-full border border-line p-3 group-hover:border-ink group-hover:bg-ink group-hover:text-white"><Icon size={18} aria-hidden /></span>
        <span className="min-w-0">
          <span className="block text-sm text-mute">{label}</span>
          <span className="block break-all font-display text-xl group-hover:text-accent">{value}</span>
        </span>
      </a>
      {copyValue && (
        <button type="button" onClick={copy} aria-label={`Copy ${label.toLowerCase()}`} className="rounded-full border border-line p-2.5 hover:border-ink">
          {copied ? <Check size={15} /> : <Copy size={15} />}
        </button>
      )}
      <span role="status" className="sr-only">{copied && 'Copied'}</span>
    </li>
  )
}

export default function Contact() {
  usePageMeta('Contact', 'Contact Elemide Daniel about illustration projects and roles.')

  return (
    <>
      <section className="drafting border-b border-line">
        <div className="container-page py-14 sm:py-20">
          <p className="text-sm font-semibold text-accent">Open to freelance projects and roles</p>
          <h1 className="mt-4 max-w-[16ch] text-[clamp(2.5rem,6vw,4.6rem)] leading-[1.05]">
            Have something that needs <em className="text-accent">explaining?</em>
          </h1>
          <p className="mt-6 max-w-[50ch] text-lg text-mute">Remote, or on site in Nigeria. Send a short brief, or reach me directly.</p>
        </div>
      </section>

      <div className="container-page grid gap-14 pt-14 lg:grid-cols-[1.35fr_1fr]">
        <div className="min-w-0"><BriefForm /></div>
        <div className="min-w-0">
          <h2 className="text-3xl">Reach me directly</h2>
          <ul className="mt-4">
            {profile.email && <Line icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} copyValue={profile.email} />}
            <Line icon={Phone} label="Phone" value={profile.phone.label} href={`tel:${profile.phone.dial}`} copyValue={profile.phone.dial} />
            {profile.links.map((l) => (
              <Line key={l.label} icon={ArrowUpRight} label={l.label} value={l.href.replace('https://www.', '')} href={l.href} />
            ))}
          </ul>
          <h2 className="mt-10 text-2xl">Helpful to include</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-mute">
            <li>Photos, sketches or CAD files of the object</li>
            <li>Where the drawing will be used: manual, packaging or web</li>
            <li>The size and file format you need</li>
          </ul>
        </div>
      </div>
    </>
  )
}
