

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faBookmark } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom'; // للتنقل
import { useSelector } from 'react-redux'; // لسحب الداتا
import './Toolbar.css';
import type { RootState } from '../../store/store';

const Toolbar: React.FC = () => {
  const navigate = useNavigate();
  
  // سحب بيانات السلايد الحالي من الـ Redux
  const { data: currentSlide } = useSelector((state: RootState) => state.currentSlide);

  // دالة الرجوع لصفحة السلايدات
  const handleBack = () => {
    navigate('/Slides'); 
  };

  const handleSave = () => {
    console.log("Save button clicked - Logic will be added here");
  };

  return (
    <div className="editor-toolbar d-flex align-items-center justify-content-between px-3">
      {/* زرار الباك */}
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

      {/* زرار الحفظ */}
      <button 
        className="btn-save d-flex align-items-center justify-content-center"
        onClick={handleSave}
      >
        <FontAwesomeIcon icon={faBookmark} className="me-2" />
        <span>Save</span>
      </button>
    </div>
  );
};

export default Toolbar;