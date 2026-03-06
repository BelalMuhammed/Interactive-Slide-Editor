
// import React, { useState } from 'react'

// import Editor from 'react-simple-wysiwyg';
// type Props = {}

// const TextUploadSection = (props: Props) => {

//   const [html, setHtml] = useState('<b>Hello</b> World!');

// function onChange(e: any) {
//     setHtml(e.target.value);
//   }

//   return (
//     <>
//           {/*============================= textarea ============================= */}
// <div className='textarea '>
//   <div className="container mt-4 p-0 ">
//       <div className=" border-0">
  
//         <div className="">
       
//           <Editor 
//             value={html} 
//             onChange={onChange} 
//             containerProps={{ style: { height: '200px', resize: 'vertical' ,width:'100%'} }}
//           />
//         </div>
//       </div>
//     </div>
// </div>

 
// <div className="text-controls  mt-5 mb-3">
//   <span>Element Control</span>
//   <div className='row justify-content-between'>
  
//      <div className="mb-3 col-6">
     
//         <input className="form-control" placeholder='X Position'/>
//       </div>

//       <div className="mb-3 col-6">
      
//         <input className="form-control" placeholder='Y Position'/>
//       </div>

//            <div className="mb-3 col-6">
   
//         <input className="form-control" placeholder='Z-index'/>
//       </div>
//   </div>
 
// </div>

//      <button className=" add-btn text-white w-100">
//           ADD
//         </button>
    
//     </>
//   )
// }

// export default TextUploadSection


import React, { useState } from 'react';
import Editor from 'react-simple-wysiwyg';
import { useDispatch } from 'react-redux';
import { addElement } from '../../features/slides/elementsSlice';

const TextUploadSection = () => {
  const dispatch = useDispatch();
  const [html, setHtml] = useState('<b>New Text</b>');
  
  // State واحدة لجميع قيم التحكم
  const [controls, setControls] = useState({
    x: 0,
    y: 0,
    z: 1
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setControls(prev => ({
      ...prev,
      [name]: parseInt(value) || 0
    }));
  };

  const handleAdd = () => {
    const newElement = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'text' as const,
      content: html,
      x: controls.x,
      y: controls.y,
      z: controls.z,
      width: 'auto', 
    height: 'auto'
    };
    
    dispatch(addElement(newElement));
    console.log("Element Added to Redux:", newElement);
  };

  return (
    <>
      <div className='textarea'>
        <Editor 
          value={html} 
          onChange={(e) => setHtml(e.target.value)} 
          containerProps={{ style: { height: '150px', width:'100%'} }}
        />
      </div>

      <div className="text-controls mt-4 mb-3">
        <span className="fw-bold d-block mb-2">Element Control</span>
        <div className='row g-2'>
          <div className="col-6">
            <input 
              name="x"
              type="number"
              className="form-control" 
              placeholder='X Position'
              onChange={handleInputChange}
            />
          </div>
          <div className="col-6">
            <input 
              name="y"
              type="number"
              className="form-control" 
              placeholder='Y Position'
              onChange={handleInputChange}
            />
          </div>
          <div className="col-12 mt-2">
            <input 
              name="z"
              type="number"
              className="form-control" 
              placeholder='Z-index'
              onChange={handleInputChange}
            />
          </div>
        </div>
      </div>

      <button className="add-btn text-white w-100" onClick={handleAdd}>
        ADD ELEMENT
      </button>
    </>
  );
};

export default TextUploadSection;