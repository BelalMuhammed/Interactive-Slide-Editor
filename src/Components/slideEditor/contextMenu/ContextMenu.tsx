import React from 'react'

interface Props {
  x: number
  y: number
  visible: boolean
}

const ContextMenu = ({
  x,
  y,
  visible
}: Props) => {

     if (!visible) return null
  return (
    <>
      <div
      className="bg-white border shadow"
      style={{
        position: "absolute",
        top: y,
        left: x,
        zIndex: 1000
      }}
    >
      <button className="dropdown-item">
        Copy
      </button>
      <button className="dropdown-item">
        Paste
      </button>
      <button className="dropdown-item text-danger">
        Delete
      </button>
    </div>
    
    </>
  )
}

export default ContextMenu