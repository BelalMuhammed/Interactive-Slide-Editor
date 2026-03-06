import React from 'react'
import type { Slide } from '../../../features/slides/types'

interface Props {
  slides: Slide[]
}

const SlideList = ({ slides }: Props) => {
  return (
    <>  <div className="p-2 border-top">
      <div className="d-flex gap-2 overflow-auto">
        {slides.map((slide) => (
          <img
            key={slide.id}
            src={slide.thumbnail}
            style={{ width: 120 }}
          />
        ))}
      </div>
    </div>
    </>
  )
}

export default SlideList