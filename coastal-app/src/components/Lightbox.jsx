import { useEffect, useRef } from 'react'
import symbolRev from '../assets/symbol-rev.png'

// Full-screen viewer for ONE project's photos. Esc closes, ←/→ change photo, Tab stays inside.
export default function Lightbox({ project, photos, index, onClose, onChange, returnFocus }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const n = photos.length || 1
  const many = n > 1
  const photo = photos[index]
  const next = (index + 1) % n
  const prev = (index - 1 + n) % n

  useEffect(() => {
    closeRef.current?.focus()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      returnFocus?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && many) onChange(next)
      else if (e.key === 'ArrowLeft' && many) onChange(prev)
      else if (e.key === 'Tab') {
        const f = dialogRef.current?.querySelectorAll('button')
        if (!f || !f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, n])

  const stop = (fn) => (e) => { e.stopPropagation(); fn() }

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${project.name}, photo ${index + 1} of ${n}`} ref={dialogRef} onClick={onClose}>
      <button ref={closeRef} type="button" className="lb-btn lb-close" aria-label="Close photo" onClick={stop(onClose)}><span aria-hidden="true">×</span></button>
      {many && <button type="button" className="lb-btn lb-prev" aria-label="Previous photo" onClick={stop(() => onChange(prev))}><span aria-hidden="true">‹</span></button>}
      {many && <button type="button" className="lb-btn lb-next" aria-label="Next photo" onClick={stop(() => onChange(next))}><span aria-hidden="true">›</span></button>}
      <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
        {photo ? (
          <img className="lb-img" src={photo.src} alt={photo.alt} />
        ) : (
          <div className="lb-placeholder">
            <img src={symbolRev} alt="" />
            <span>Real project photo goes here</span>
          </div>
        )}
        <figcaption>
          <span className="label">{project.label}</span>
          <strong>{project.name}</strong>
          {many && <span className="count">{index + 1} / {n}</span>}
        </figcaption>
      </figure>
    </div>
  )
}
