import React, { useState, type ChangeEvent } from 'react'
import { faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import './ImageUploadSection.css'
type Props = {}

interface ImageItem {
  id: string;
  url: string;
}

const ImageUploadSection = (props: Props) => {
    const [images, setImages] = useState<ImageItem[]>([]);

    // وظيفة رفع الصورة وتحويلها لـ URL مؤقت
  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newImage: ImageItem = {
        id: Math.random().toString(36).substr(2, 9),
        url: URL.createObjectURL(file),
      };
      setImages([...images, newImage]);
    }
  };
  return (
    <>
    <div className="container mt-4 " style={{ backgroundColor: '#fff' }}>
      {/* Input منطقة اختيار الملف المصممة زي الصورة */}
      <div className="row p-0 mb-5">
        <div className="p-0">
          <div className="custom-file-input-container">
            <label htmlFor="file-upload" className="upload-label">
              <span className="upload-button">Choose File</span>
              <span className="upload-text"></span>
            </label>
            <input 
              id="file-upload" 
              type="file" 
              accept="image/*" 
              onChange={handleImageUpload}
              style={{ display: 'none' }} 
            />
          </div>
        </div>
      </div>

      {/* عرض الصور المرفوعة على شكل كروت */}
      <div className="row  justify-content-between ">
        {images.map((img) => (
          <div className="col-md-5 p-0 my-2" key={img.id}>
            <div className="image-card-container ">
              <img src={img.url} alt="Uploaded" className=" img-fluid-Section  rounded-4 shadow-sm" />
              
              {/* الطبقة التي تظهر فوق الصورة (Overlay) */}
              <div className="image-overlay d-flex flex-column justify-content-center align-items-center">
                <button className="btn overlay-btn mb-2">Add to slide</button>
                <button className="btn overlay-btn overlay-btn-background">use as background</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="text-controls  mt-5 mb-3">
  <span>Element Control</span>
  <div className='row justify-content-between'>
       <div className="mb-3 col-6">
     
        <input className="form-control" placeholder='width'/>
      </div>

           <div className="mb-3 col-6">
     
        <input className="form-control" placeholder='height'/>
      </div>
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

export default ImageUploadSection