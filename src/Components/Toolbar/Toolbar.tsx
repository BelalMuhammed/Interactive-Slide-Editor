
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faBookmark } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import html2canvas from 'html2canvas'; 
import toast from 'react-hot-toast'; // استيراد المكتبة
import './Toolbar.css';
import type { RootState, AppDispatch } from '../../store/store';
import api from "../../api/axiosConfig";
import { setSlideContent } from '../../features/slides/elementsSlice';
import { fetchSlides } from '../../features/slides/slidesSlice';

const Toolbar: React.FC = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  
  const { data: currentSlide, currentSlideId } = useSelector((state: RootState) => state.currentSlide);
  const { items, backgroundUrl } = useSelector((state: RootState) => state.elements);

  const handleBack = () => {
    navigate('/Slides'); 
  };

  const handleSave = async () => {
    const slideElement = document.getElementById('slide-container');
    if (!slideElement || !currentSlideId || isSaving) return;

    // نبدأ بإظهار رسالة الـ Loading
    const loadingToast = toast.loading('Preparing slide...');

    try {
      setIsSaving(true);

      // 1. التقاط سكرين شوت
      const canvas = await html2canvas(slideElement, {
        useCORS: true,
        scale: 0.6, 
        backgroundColor: "#ffffff",
        logging: false,
      });
      
      const screenshotPreview = canvas.toDataURL('image/jpeg', 0.4); 

      // 2. تحديث الواجهة والـ Redux
      setPreviewImage(screenshotPreview);
      setShowPreview(true);
      dispatch(setSlideContent({ items, background: backgroundUrl }));

      // 3. تجهيز الـ Payload
      const payload = {
        ...currentSlide,
        thumbnail: screenshotPreview,
        content: { items, backgroundUrl },
        updatedAt: new Date().toISOString()
      };

      // 4. الحفظ في الـ API
      toast.loading('Saving to cloud...', { id: loadingToast }); // تحديث نفس الـ Toast
      await api.put(`/slides-of-designer/${currentSlideId}`, payload);

      // 5. تحديث القائمة في الخلفية
      dispatch(fetchSlides({ page: 1, name: '' }));

      // نجاح العملية
      toast.success('Slide saved successfully!', { id: loadingToast });
    } catch (error) {
      console.error("Save Error:", error);
      // فشل العملية
      toast.error('Failed to save slide. Please try again.', { id: loadingToast });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="editor-toolbar d-flex align-items-center justify-content-between px-3">
      <button 
        className="btn-back d-flex align-items-center justify-content-center"
        onClick={handleBack}
      >
        <FontAwesomeIcon icon={faChevronLeft} className="me-2" />
        <span>Back</span>
      </button>

      <div className="slide-title-display text-muted fw-bold">
        {currentSlide ? (currentSlide as any).name : 'Loading Slide...'}
      </div>

      <button 
        className="btn-save d-flex align-items-center justify-content-center"
        onClick={handleSave}
        disabled={isSaving}
      >
        <FontAwesomeIcon icon={faBookmark} className="me-2" />
        <span>{isSaving ? 'Saving...' : 'Save'}</span>
      </button>

      {/* Preview Modal */}
      {showPreview && (
        <div className="preview-modal-overlay" onClick={() => setShowPreview(false)}>
          <div className="preview-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="preview-modal-header">
              <h2>Preview screenshot</h2>
              <button className="close-btn" onClick={() => setShowPreview(false)}>&times;</button>
            </div>
            
            <div className="preview-image-container">
              <img src={previewImage} alt="Slide Preview" />
            </div>
            
            <div className="preview-modal-footer">
              <button className="btn-confirm" onClick={() => {
                setShowPreview(false);
                toast('Nice work! Your changes are safe.', { icon: '👏' });
              }}>
                Confirm & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Toolbar;