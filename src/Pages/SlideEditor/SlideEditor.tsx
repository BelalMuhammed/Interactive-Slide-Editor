import React, { useState } from 'react'
import LeftSidebar from '../../Components/slideEditor/leftSidebar/LeftSidebar'
import WorkArea from '../../Components/slideEditor/workArea/WorkArea'
import RightSidebar from '../../Components/slideEditor/rightSidebar/RightSidebar'
import SlideList from '../../Components/slideEditor/slideList/SlideList'
// import ContextMenu from '../../Components/slideEditor/contextMenu/contextMenu'
import Navbar from '../../Components/Toolbar/Navbar'

type Props = {}

// const [contextMenu, setContextMenu] = useState({
//     visible: false,
//     x: 0,
//     y: 0
//   })

  const slides = [
    {
      id: 1,
      title: "slide 1",
      thumbnail: "https://picsum.photos/200/120"
    },
    {
      id: 2,
      title: "slide 2",
      thumbnail: "https://picsum.photos/200/120"
    }
  ]

  
    const handleRightClick = (
    e: React.MouseEvent
  ) => {
    e.preventDefault()

  
  }

const SlideEditor = (props: Props) => {
  return (
    <>
   {/* <Navbar/> */}
<div className="d-flex justify-content-center vw-100 vh-100 SlideEditor-bg">
  <div style={{ maxWidth: 1200, width: "100%" }}>
      <div className="d-flex flex-column vh-100 " onContextMenu={handleRightClick}>
      
      {/* Main Editor Area */}
      <div className="d-flex flex-grow-1 overflow-hidden">

        {/* Left Sidebar */}
        <div className="d-none d-md-block flex-shrink-0" style={{ minWidth: 220, maxWidth: 400 }}>
          <LeftSidebar />
        </div>

        {/* Work Area */}
       <WorkArea></WorkArea>

        {/* Right Sidebar */}
        <div className="d-none d-md-block flex-shrink-0" style={{ minWidth: 200, maxWidth: 260 }}>
          <RightSidebar />
        </div>

      </div>

      {/* Slide List */}
      {/* <div className="border-top">
        <SlideList slides={slides} />
      </div> */}

      {/* Context Menu */}
      {/* <ContextMenu {...contextMenu} /> */}
    </div>

  </div>
</div>

 

    </>
  )
}

export default SlideEditor