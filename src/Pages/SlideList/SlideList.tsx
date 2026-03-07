


import { faEdit, faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import "./SlideList.css";
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'; // إضافة useNavigate للتنقل
import type { AppDispatch, RootState } from '../../store/store';
import { fetchSlides, setCurrentPage } from '../../features/slides/slidesSlice';

const SlideList = () => {
  const navigate = useNavigate(); // تعريف الـ navigate
  const dispatch = useDispatch<AppDispatch>();
  const { list, loading, error, totalCount, currentPage } = useSelector((state: RootState) => state.slides);

  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 5; // نفس الـ limit الموجود في الباك اند
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  // استدعاء البيانات عند تغيير الصفحة أو البحث
  useEffect(() => {
    dispatch(fetchSlides({ page: currentPage, name: searchTerm }));
  }, [dispatch, currentPage]);

  const handleSearch = () => {
    dispatch(setCurrentPage(1)); // ارجع لصفحة 1 عند البحث
    dispatch(fetchSlides({ page: 1, name: searchTerm }));
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      dispatch(setCurrentPage(page));
    }
  };

  // دالة التعامل مع ضغطة زرار الـ Edit
  const handleEdit = (id: string | number) => {
    navigate(`/SlideEditor/${id}`);
  };

  return (
    <div className="container py-4 px-md-5 min-vh-100">
      <h2 className="mb-4 page-title">Slides Dashboard</h2>

      {/* البحث */}
      <div className="search-card p-4 mb-5 shadow-sm">
        <div className="row align-items-end">
          <div className="col-md-9">
            <label className="form-label text-muted">Slide Name</label>
            <input 
              type="text" 
              className="form-control border-0 bg-white py-2 shadow-none" 
              placeholder="Search by name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <div className="col-md-3 mt-3 mt-md-0">
            <button onClick={handleSearch} className="btn search-btn w-100 py-2 text-white fw-bold d-flex align-items-center justify-content-center gap-2">
              <FontAwesomeIcon icon={faSearch} /> Search
            </button>
          </div>
        </div>
      </div>

      {loading && <div className="text-center my-5"><div className="spinner-border text-primary"></div></div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && (
        <div className="table-responsive-wrapper">
          <div className="slides-table-container custom-min-width">
            <div className="row g-2 mb-2 flex-nowrap">
              <div className="col-4"><div className="header-cell w-100">Slide Name</div></div>
              <div className="col-3"><div className="header-cell w-100 text-center">Type</div></div>
              <div className="col-3"><div className="header-cell w-100 text-center">Status</div></div>
              <div className="col-2"><div className="header-cell w-100 text-center">Actions</div></div>
            </div>

            {list.map((slide, index) => (
              <div className="row g-2 mb-2 flex-nowrap" key={slide.id || index}>
                <div className="col-4"><div className="data-cell w-100">{slide.name}</div></div>
                <div className="col-3"><div className="data-cell w-100 justify-content-center text-muted">{slide.type || 'Slide'}</div></div>
                <div className="col-3"><div className="data-cell w-100 justify-content-center text-muted">Active</div></div>
                <div className="col-2">
                  <div className="data-cell w-100 justify-content-center">
                    <button 
                      onClick={() => handleEdit(slide.id)} 
                      className="btn p-0 border-0 text-secondary action-icon"
                    >
                      <FontAwesomeIcon icon={faEdit} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pagination الديناميكي */}
      <nav className="mt-5 d-flex justify-content-between align-items-center">
        <div className="text-muted small">
          Showing {list.length} of {totalCount} results
        </div>
        <ul className="pagination pagination-sm gap-1">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <span className="page-link cursor-pointer" onClick={() => goToPage(currentPage - 1)}>Previous</span>
          </li>
          
          {[...Array(totalPages)].map((_, i) => (
            <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
              <span className="page-link cursor-pointer" onClick={() => goToPage(i + 1)}>{i + 1}</span>
            </li>
          ))}

          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <span className="page-link cursor-pointer" onClick={() => goToPage(currentPage + 1)}>Next</span>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default SlideList;
