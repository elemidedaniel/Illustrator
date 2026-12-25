import { useState } from 'react'
import { Mail, MessageCircle, Send } from 'lucide-react'
import { profile } from '../data/profile.js'

const formId = import.meta.env.VITE_FORMSPREE_ID
const kinds = ['Assembly guide', 'Technical drawing', 'Product illustration', 'Characters', 'Something else']

export default function BriefForm() {
  const [status, setStatus] = useState('')

  // One brief, sent whichever way the visitor picks.
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const channel = event.nativeEvent.submitter?.value
    const data = new FormData(form)
    const text = [
      `Hello Daniel, I’m ${data.get('name')}.`,
      `I need: ${data.get('kind')}`,
      data.get('deadline') ? `Deadline: ${data.get('deadline')}` : null,
      '',
      data.get('message'),
    ].filter((line) => line !== null).join('\n')

    if (channel === 'whatsapp') {
      window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
      setStatus('Your message is ready in WhatsApp. Press send there.')
    } else if (channel === 'email') {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Illustration project: ${data.get('kind')}`)}&body=${encodeURIComponent(text)}`
      setStatus('Your email app should open with the message. Press send there.')
    } else {
      setStatus('Sending…')
      try {
        const response = await fetch(`https://formspree.io/f/${formId}`, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
        if (!response.ok) throw new Error(response.statusText)
        form.reset()
        setStatus('Message sent. Thank you.')
      } catch {
        setStatus('The message did not send. Please try WhatsApp or call instead.')
      }
    }
  }

  const field = 'mt-2 w-full border border-line bg-white p-3.5 text-base font-normal focus:border-ink'
  const button = 'inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold'
  const primary = `${button} bg-ink text-white hover:bg-accent`
  const secondary = `${button} border border-ink hover:border-accent hover:text-accent`

  return (
    <form onSubmit={submit} className="border border-ink bg-white p-5 shadow-[10px_10px_0_0_var(--color-line)] sm:p-9">
      <h2 className="text-3xl">Tell me about the job</h2>
      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {kinds.map((kind, i) => (
            <label key={kind} className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
              <input type="radio" name="kind" value={kind} defaultChecked={i === 0} className="sr-only" />
              {kind}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Your name<input name="name" required autoComplete="name" className={field} /></label>
        <label className="text-sm font-semibold">Deadline (optional)<input name="deadline" placeholder="e.g. end of January" className={field} /></label>
        {formId && <label className="text-sm font-semibold sm:col-span-2">Your email (to send from this page)<input name="email" type="email" autoComplete="email" className={field} /></label>}
        <label className="text-sm font-semibold sm:col-span-2">Project details<textarea name="message" rows={5} required placeholder="What should be drawn, and where will it be used?" className={field} /></label>
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        {profile.whatsapp && <button value="whatsapp" className={primary}><MessageCircle size={17} aria-hidden /> Send on WhatsApp</button>}
        {profile.email && <button value="email" className={secondary}><Mail size={17} aria-hidden /> Send by email</button>}
        {formId && <button value="form" className={secondary}><Send size={17} aria-hidden /> Send from this page</button>}
      </div>
      <p role="status" className="mt-4 text-sm text-mute">{status}</p>
    </form>
  )
}
