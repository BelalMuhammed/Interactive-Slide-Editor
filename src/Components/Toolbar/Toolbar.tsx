import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faBookmark } from '@fortawesome/free-solid-svg-icons';
import './Toolbar.css';

const Toolbar: React.FC = () => {
  return (
    <div className="editor-toolbar d-flex align-items-center justify-content-between px-3">
      {/* زرار الباك */}
      <button className="btn-back d-flex align-items-center justify-content-center">
        <FontAwesomeIcon icon={faChevronLeft} className="me-2" />
        <span>Back</span>
      </button>

      {/* اسم السلايد في المنتصف */}
      <div className="slide-title-display text-muted">
        02_Slide_name_goes_here
      </div>

      {/* زرار الحفظ */}
      <button className="btn-save d-flex align-items-center justify-content-center">
        <FontAwesomeIcon icon={faBookmark} className="me-2" />
        <span>Save</span>
      </button>
    </div>
  );
};

export default Toolbar;