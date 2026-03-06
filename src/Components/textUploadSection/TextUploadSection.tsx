
import React, { useState } from 'react'

import Editor from 'react-simple-wysiwyg';
type Props = {}

const TextUploadSection = (props: Props) => {

  const [html, setHtml] = useState('<b>Hello</b> World!');

function onChange(e: any) {
    setHtml(e.target.value);
  }

  return (
    <>
          {/*============================= textarea ============================= */}
<div className='textarea '>
  <div className="container mt-4 p-0 ">
      <div className=" border-0">
  
        <div className="">
       
          <Editor 
            value={html} 
            onChange={onChange} 
            containerProps={{ style: { height: '200px', resize: 'vertical' ,width:'100%'} }}
          />
        </div>
      </div>
    </div>
</div>

 
<div className="text-controls  mt-5 mb-3">
  <span>Element Control</span>
  <div className='row justify-content-between'>
  
     <div className="mb-3 col-6">
     
        <input className="form-control" placeholder='X Position'/>
      </div>

      <div className="mb-3 col-6">
      
        <input className="form-control" placeholder='Y Position'/>
      </div>

           <div className="mb-3 col-6">
   
        <input className="form-control" placeholder='Z-index'/>
      </div>
  </div>
 
</div>

     <button className=" add-btn text-white w-100">
          ADD
        </button>
    
    </>
  )
}

export default TextUploadSection