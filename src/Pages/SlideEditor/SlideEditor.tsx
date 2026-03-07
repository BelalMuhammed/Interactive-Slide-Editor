// import React, { useEffect, useState } from 'react'
// import LeftSidebar from '../../Components/slideEditor/leftSidebar/LeftSidebar'
// import WorkArea from '../../Components/slideEditor/workArea/WorkArea'
// import RightSidebar from '../../Components/slideEditor/rightSidebar/RightSidebar'
// import SlideList from '../../Components/slideEditor/slideList/SlideList'
// // import ContextMenu from '../../Components/slideEditor/contextMenu/contextMenu'
// import Navbar from '../../Components/Navbar/Navbar'
// import Toolbar from '../../Components/Toolbar/Toolbar'

// type Props = {}



//   const slides = [
//     {
//       id: 1,
//       title: "slide 1",
//       thumbnail: "https://picsum.photos/200/120"
//     },
//     {
//       id: 2,
//       title: "slide 2",
//       thumbnail: "https://picsum.photos/200/120"
//     }
//   ]


  
   

// const SlideEditor = (props: Props) => {

//    useEffect(()=>{
 
//     console.log("Check Env:", import.meta.env.VITE_API_BASE_URL);
//    },[])

//   return (
//     <>


//  <div className="d-flex justify-content-center w-100 vh-100 SlideEditor-bg overflow-hidden">
//       <div style={{ maxWidth: 1400, width: "100%" }} className="position-relative d-flex">
        
//         {/* الجزء الأيسر والأوسط (Toolbar + WorkArea) */}
//         <div className="flex-grow-1 d-flex flex-column h-100 shadow-sm">
//           {/* الـ Toolbar مكانه هنا فوق الـ Left Sidebar والـ WorkArea */}
//           <Toolbar />

//           <div className="d-flex flex-grow-1 overflow-hidden">
//             {/* Left Sidebar */}
//             <div className="d-none d-md-block flex-shrink-0 border-end" style={{ minWidth: 260, maxWidth: 400 }}>
//               <LeftSidebar />
//             </div>

//             {/* Work Area */}
//             <WorkArea />
//           </div>
//         </div>

//         {/* Right Sidebar (Search Bar) */}
//         {/* لاحظ الـ z-index هنا عشان يظهر فوق الـ Toolbar */}
//         <div 
//           className="d-none d-lg-block flex-shrink-0 bg-white shadow" 
//           style={{ 
//             minWidth: 260, 
//             maxWidth: 300, 
//             zIndex: 100, // عشان يغطي البار
//             height: '100vh',
//             borderLeft: '1px solid #eee'
//           }}
//         >
//           <RightSidebar />
//         </div>
//       </div>
//     </div>

//     </>
//   )
// }

// export default SlideEditor

import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchSlideById, clearCurrentSlide } from '../../features/slides/currentSlideSlice'
import { setSlideContent } from '../../features/slides/elementsSlice'
import type { AppDispatch, RootState } from '../../store/store'

// Components
import LeftSidebar from '../../Components/slideEditor/leftSidebar/LeftSidebar'
import WorkArea from '../../Components/slideEditor/workArea/WorkArea'
import RightSidebar from '../../Components/slideEditor/rightSidebar/RightSidebar'
import Toolbar from '../../Components/Toolbar/Toolbar'

const SlideEditor = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  
  const { data: currentSlide, loading, error } = useSelector(
    (state: RootState) => state.currentSlide
  );

  // تحديث الـ Elements Slice بمجرد وصول بيانات السلايد
  useEffect(() => {
    if (currentSlide) {
      const slide = currentSlide as any; // لتجاوز خطأ التايب سكريبت في الوصول للخصائص
      dispatch(setSlideContent({
        items: slide.elements || [],
        background: slide.background_image || ''
      }));
    }
  }, [currentSlide, dispatch]);

  // جلب البيانات من الـ API عند الدخول
  useEffect(() => {
    if (id) {
      dispatch(fetchSlideById(id));
    }
    return () => {
      dispatch(clearCurrentSlide());
    };
  }, [id, dispatch]);

  if (loading) return (
    <div className="vh-100 d-flex justify-content-center align-items-center"><div className="spinner-border text-primary"></div></div>
  );

  if (error) return (
    <div className="alert alert-danger m-5">Error: {error}</div>
  );

  return (
    <div className="d-flex justify-content-center w-100 vh-100 SlideEditor-bg overflow-hidden">
      <div style={{ maxWidth: 1400, width: "100%" }} className="position-relative d-flex">
        <div className="flex-grow-1 d-flex flex-column h-100 shadow-sm">
          <Toolbar />
          <div className="d-flex flex-grow-1 overflow-hidden">
            <div className="d-none d-md-block flex-shrink-0 border-end" style={{ minWidth: 260, maxWidth: 400 }}>
              <LeftSidebar />
            </div>
            {/* تم حذف البروبس slideData لأنها بتسبب أيرور والـ WorkArea بتقرأ من الـ Store */}
            <WorkArea /> 
          </div>
        </div>
        <div className="d-none d-lg-block flex-shrink-0 bg-white shadow" style={{ minWidth: 260, maxWidth: 300, zIndex: 100 }}>
          <RightSidebar />
        </div>
      </div>
    </div>
  )
}

export default SlideEditor;