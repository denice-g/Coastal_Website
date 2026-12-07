import { useRef, useState } from 'react'
import ProjectCard from './Project_Card.jsx'
import Lightbox from './Lightbox.jsx'
import { getPhotos } from './photos.js'

// Grid of project cards. Clicking a photo opens that project's photos large in a lightbox.
export default function ProjectGrid({ items }) {
  const [open, setOpen] = useState(null) // { id, photo }
  const trigger = useRef(null)
  const current = open && items.find((p) => p.id === open.id)

  return (
    <>
      <div className="grid g-work">
        {items.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            onOpen={(photo, el) => { trigger.current = el; setOpen({ id: p.id, photo }) }}
          />
        ))}
      </div>
      {current && (
        <Lightbox
          project={current}
          photos={getPhotos(current)}
          index={open.photo}
          onChange={(photo) => setOpen({ id: open.id, photo })}
          onClose={() => setOpen(null)}
          returnFocus={trigger.current}
        />
      )}
    </>
  )
}