// import React from 'react'
// import './LeftSidebar.css'
// // import Editor from 'react-simple-wysiwyg';
// import ImageUploadSection from '../../ImageUploadSection/ImageUploadSection';
// import TextUploadSection from '../../textUploadSection/TextUploadSection';
// // import TextUploadSection from '../../textUploadSection/TextUploadSection';


// type Props = {}


// const LeftSidebar = (props: Props) => {





//   return (

//     <>
//       <div className="  p-3 border-end flex-shrink-0 position-relative" style={{ width: 380 }}>
//       <h5 className="mb-3 text-center">ADD ELEMENT</h5>

//       <div className="mb-3 d-flex justify-content-between gap-2 flex-wrap">
//         <button className="leftsidebar-btn ms-2">Text</button>
//         <button className="leftsidebar-btn me-2">Image</button>
//       </div>

// <TextUploadSection/>
// <ImageUploadSection/>
 

//       <button className="btn add-btn text-white w-100">
//         ADD
//       </button>
//     </div>
//     </>
  
//   )
// }

// export default LeftSidebar

import React, { useState } from 'react'
import './LeftSidebar.css'
import ImageUploadSection from '../../ImageUploadSection/ImageUploadSection';
import TextUploadSection from '../../textUploadSection/TextUploadSection';

type Props = {}

const LeftSidebar = (props: Props) => {
  // 1. إنشاء State لتحديد السيكشن المعروض (الافتراضي نص مثلاً)
  const [activeTab, setActiveTab] = useState<'text' | 'image'>('text');

  return (
    <>
      <div className="p-3 border-end flex-shrink-0 position-relative" style={{ width: 380 }}>
        <h5 className="mb-3 text-center">ADD ELEMENT</h5>

        <div className="mb-3 d-flex justify-content-between gap-2 flex-wrap">
          {/* 2. إضافة حدث عند الضغط وتغيير الكلاس بناءً على الاختيار */}
          <button 
            className={`leftsidebar-btn ms-2 ${activeTab === 'text' ? 'selected-btn' : ''}`}
            onClick={() => setActiveTab('text')}
          >
            Text
          </button>
          
          <button 
            className={`leftsidebar-btn me-2 ${activeTab === 'image' ? 'selected-btn' : ''}`}
            onClick={() => setActiveTab('image')}
          >
            Image
          </button>
        </div>

        {/* 3. عرض السيكشن المختار فقط بناءً على قيمة activeTab */}
        <div className="section-container my-4">
            {activeTab === 'text' && <TextUploadSection />}
            {activeTab === 'image' && <ImageUploadSection />}
        </div>

   
      </div>
    </>
  )
}

export default LeftSidebar;