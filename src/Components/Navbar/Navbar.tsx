

import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignOutAlt, faUserCircle } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import type { AppDispatch, RootState } from '../../store/store';

type Props = {}

const Navbar = (props: Props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // جلب بيانات المستخدم الحقيقية من الـ Redux
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <>
    <nav className="navbar navbar-dark p-0" style={{ backgroundColor: '#28335B', height: '70px' }}>
      <div className="container p-0 d-flex justify-content-end align-items-center">
        
        {/* الجزء الخاص ببيانات المستخدم */}
        <div className="d-flex align-items-center text-white me-4">
          <div className=" rounded-circle d-flex justify-content-center align-items-center me-2" 
               style={{ width: '40px', height: '40px' }}>
               <FontAwesomeIcon icon={faUserCircle} className="text-white fs-1" />
          </div>

          <div className="d-flex flex-column lh-1">
            {/* عرض الاسم والوظيفة ديناميكياً */}
            <span className="fw-bold mb-1" style={{ fontSize: '1.1rem' }}>{user?.name || 'HELEN SMITH'}</span>
            <small className="text-uppercase text-light-50" style={{ fontSize: '0.75rem' }}>{user?.role || 'Project User'}</small>
          </div>
        </div>

        {/* زر تسجيل الخروج */}
        <div 
          className="rounded-circle d-flex justify-content-center align-items-center " 
          onClick={handleLogout} // تنفيذ الخروج هنا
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