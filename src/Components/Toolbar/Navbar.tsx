import React from 'react'
// 1. استيراد المكون الأساسي
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// 2. استيراد الأيقونات اللي محتاجها بالظبط
import { faSignOutAlt, faUserCircle } from '@fortawesome/free-solid-svg-icons';
type Props = {}

const Navbar = (props: Props) => {
  return (
    <>
    <nav className="navbar navbar-dark px-4" style={{ backgroundColor: '#28335B', height: '70px' }}>
      <div className="container-fluid d-flex justify-content-end align-items-center">
        
        {/* الجزء الخاص ببيانات المستخدم */}
        <div className="d-flex align-items-center text-white me-4">
          {/* أيقونة المستخدم (ممكن تستبدلها بصورة) */}
          <div className=" rounded-circle d-flex justify-content-center align-items-center me-2" 
               style={{ width: '40px', height: '40px' }}>
            {/* <i className="bi bi-person-fill text-secondary fs-4"></i> */}
               <FontAwesomeIcon icon={faUserCircle} className="text-white fs-1" />
          </div>

  
          
          <div className="d-flex flex-column lh-1">
            <span className="fw-bold mb-1" style={{ fontSize: '1.1rem' }}>HELEN SMITH</span>
            <small className="text-uppercase text-light-50" style={{ fontSize: '0.75rem' }}>Project User</small>
          </div>
        </div>

        {/* زر تسجيل الخروج */}
        <div 
          className="rounded-circle d-flex justify-content-center align-items-center " 
          style={{ 
            width: '40px', 
            height: '40px', 
            backgroundColor: '#3199BC',
            cursor: 'pointer' 
          }}
        >
          <FontAwesomeIcon icon={faSignOutAlt} className="text-white fs-5" />
        </div>

      </div>
    </nav>
    
    </>
  )
}

export default Navbar