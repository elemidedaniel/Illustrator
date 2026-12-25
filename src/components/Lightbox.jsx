import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import Picture from './Picture.jsx'

export default function Lightbox({ images, index, title, onChange, onClose }) {
  const ref = useRef(null)
  const many = images.length > 1
  const step = (d) => onChange((index + d + images.length) % images.length)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const onKeyDown = (e) => {
    if (!many) return
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  }

  const button = 'rounded-full border border-line bg-white p-3 hover:border-ink'

  return (
    <dialog ref={ref} onClose={onClose} onKeyDown={onKeyDown} aria-label={`${title}, full size`} className="m-0 h-dvh max-h-none w-screen max-w-none bg-white p-4">
      <div className="flex h-full flex-col gap-3">
        <button type="button" onClick={() => ref.current.close()} aria-label="Close" className={`${button} self-end`}><X size={20} /></button>
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <Picture name={images[index]} eager alt={`${title}, image ${index + 1} of ${images.length}`} className="max-h-full w-auto max-w-full object-contain" />
        </div>
        {many && (
          <div className="flex items-center justify-center gap-5">
            <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={button}><ArrowLeft size={20} /></button>
            <span className="text-sm tabular-nums text-mute">{index + 1} / {images.length}</span>
            <button type="button" onClick={() => step(1)} aria-label="Next image" className={button}><ArrowRight size={20} /></button>
          </div>
        )}
      </div>
    </dialog>
  )
}
