

import React, { useState, type ChangeEvent } from 'react';
import { useDispatch } from 'react-redux';
import { addElement, setBackground } from '../../features/slides/elementsSlice'; 
import './ImageUploadSection.css';

interface ImageItem {
  id: string;
  url: string; 
}

const ImageUploadSection = () => {
  const dispatch = useDispatch();
  const [images, setImages] = useState<ImageItem[]>([]);
  const [controls, setControls] = useState({ width: 200, height: 150, x: 50, y: 50, z: 2 });

  // --- دالة ضغط الصور وتحويلها لـ Base64 خفيف الحجم ---
  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          // تحديد أقصى عرض للصورة 800 بكسل (كافي جداً للسلايد)
          const MAX_WIDTH = 800; 
          const scaleSize = MAX_WIDTH / img.width;
          
          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scaleSize;

          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          
          // تحويل الصورة لـ JPEG بجودة 0.6 لتقليل المساحة لأقصى درجة
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.6);
          resolve(compressedBase64);
        };
      };
    });
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        // الضغط بدلاً من التحويل المباشر
        const compressedBase64 = await compressImage(file);
        
        const newImage: ImageItem = {
          id: Math.random().toString(36).substr(2, 9),
          url: compressedBase64,
        };
        setImages([...images, newImage]);
      } catch (error) {
        console.error("Error compressing image:", error);
      }
    }
  };

  const handleAddToSlide = (url: string) => {
    dispatch(addElement({
      id: Math.random().toString(36).substring(2, 9),
      type: 'image',
      url: url, 
      x: Number(controls.x),
      y: Number(controls.y),
      z: Number(controls.z),
      width: Number(controls.width),
      height: 'auto',
      z_index: Number(controls.z)
    }));
  };

  const handleUseAsBackground = (url: string) => {
    dispatch(setBackground(url));
  };

  return (
    <>
      <div className="container mt-4" style={{ backgroundColor: '#fff' }}>
        <div className="row p-0 mb-5">
          <div className="p-0">
            <div className="custom-file-input-container">
              <label htmlFor="file-upload" className="upload-label">
                <span className="upload-button">Choose File</span>
              </label>
              <input id="file-upload" type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
            </div>
          </div>
        </div>

        <div className="row justify-content-between">
          {images.map((img) => (
            <div className="col-md-5 p-0 my-2" key={img.id}>
              <div className="image-card-container">
                <img src={img.url} alt="Uploaded" className="img-fluid-Section rounded-4 shadow-sm" />
                <div className="image-overlay d-flex flex-column justify-content-center align-items-center">
                  <button onClick={() => handleAddToSlide(img.url)} className="btn overlay-btn mb-2">Add to slide</button>
                  <button onClick={() => handleUseAsBackground(img.url)} className="btn overlay-btn overlay-btn-background">use as background</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-controls mt-5 mb-3">
        <span>Element Control</span>
        <div className='row justify-content-between g-2'>
          <div className=" col-6">
            <input type="number" className="form-control" placeholder='width' onChange={(e) => setControls({...controls, width: parseInt(e.target.value)})} />
          </div>
          <div className="col-6">
            <input type="number" className="form-control" placeholder='height' onChange={(e) => setControls({...controls, height: parseInt(e.target.value)})} />
          </div>
          <div className="col-6">
            <input type="number" className="form-control" placeholder='X Position' onChange={(e) => setControls({...controls, x: parseInt(e.target.value)})} />
          </div>
          <div className="col-6 ">
            <input type="number" className="form-control" placeholder='Y Position' onChange={(e) => setControls({...controls, y: parseInt(e.target.value)})} />
          </div>
          <div className="col-6">
            <input type="number" className="form-control" placeholder='Z-index' onChange={(e) => setControls({...controls, z: parseInt(e.target.value)})} />
          </div>
        </div>
      </div>
      <button className="add-btn text-white w-100">ADD</button>
    </>
  );
};

export default ImageUploadSection;