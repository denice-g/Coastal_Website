import { useRef, useState } from 'react'
import symbolRev from '../assets/symbol-rev.png'
import { getPhotos } from './photos.js'

// One project: a swipeable photo carousel (arrows, dots, trackpad/touch scroll) + caption.
export default function ProjectCard({ project, onOpen }) {
  const photos = getPhotos(project)
  const slides = photos.length ? photos : [null] // null = placeholder
  const n = slides.length
  const many = n > 1
  const trackRef = useRef(null)
  const [i, setI] = useState(0)

  const go = (idx) => {
    const t = trackRef.current
    if (!t) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    t.scrollTo({ left: ((idx + n) % n) * t.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  }
  const onScroll = () => {
    const t = trackRef.current
    if (t && t.clientWidth) setI(Math.round(t.scrollLeft / t.clientWidth))
  }

  return (
    <div className="card-project">
      <div className="carousel" role="group" aria-roledescription="carousel" aria-label={`${project.name} photos`}>
        <div className="carousel-track" ref={trackRef} onScroll={onScroll}>
          {slides.map((ph, k) => (
            <div className="slide" key={k} role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
              <button
                type="button"
                className="media-btn"
                aria-label={`View larger: ${project.name}, photo ${k + 1} of ${n}`}
                onClick={(e) => onOpen(k, e.currentTarget)}
              >
                <div className="media">
                  {ph ? (
                    <img className="photo" src={ph.src} alt={ph.alt} loading={k === 0 ? 'eager' : 'lazy'} />
                  ) : (
                    <>
                      <img src={symbolRev} alt="" />
                      <span>Real project photo goes here</span>
                    </>
                  )}
                </div>
                <span className="expand-hint" aria-hidden="true">View larger ⤢</span>
              </button>
            </div>
          ))}
        </div>
        {many && (
          <>
            <button type="button" className="car-btn car-prev" aria-label="Previous photo" onClick={() => go(i - 1)}><span aria-hidden="true">‹</span></button>
            <button type="button" className="car-btn car-next" aria-label="Next photo" onClick={() => go(i + 1)}><span aria-hidden="true">›</span></button>
            <div className="car-count" aria-live="polite">{i + 1} / {n}</div>
            <div className="car-dots">
              {slides.map((_, k) => (
                <button key={k} type="button" className={k === i ? 'on' : ''} aria-label={`Show photo ${k + 1}`} aria-current={k === i} onClick={() => go(k)} />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="label">{project.label}</div>
      <h3>{project.name}</h3>
    </div>
  )
}