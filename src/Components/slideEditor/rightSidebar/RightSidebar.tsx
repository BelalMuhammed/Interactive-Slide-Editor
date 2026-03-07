

import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'; 

import './RightSidebar.css'
import type { AppDispatch, RootState } from '../../../store/store';
import { fetchSlides } from '../../../features/slides/slidesSlice';

type Props = {}

const RightSidebar = (props: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>(); // الحصول على الـ id من الرابط الحالي
  
  const { list, loading } = useSelector((state: RootState) => state.slides);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchSlides({ page: 1, name: searchTerm }));
  }, [dispatch]);

  useEffect(() => {
    if (list.length > 0) {
      console.log("RightSidebar - Slides Data:", list);
    }
  }, [list]);

  const handleSearch = () => {
    console.log("Searching for:", searchTerm);
    dispatch(fetchSlides({ page: 1, name: searchTerm }));
  };

  return (
    <>
      <div className="border-start flex-shrink-0" style={{ width: 260 }}>
        
        <div className='bg-light mx-2 mt-2 rounded-3 p-1 mb-4'>
          <h3 className='ms-3 h6 mb-4'>Slide Name</h3>
          <div className='d-flex align-items-center'>
            <input
              className="form-control mb-3 rounded-2 me-2"
              placeholder="Slide name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <div onClick={handleSearch} style={{ cursor: 'pointer' }}>
              <FontAwesomeIcon 
                icon={faMagnifyingGlass} 
                className="fs-5 bg-warning py-2 px-3 rounded-2 text-white mb-3" 
              />
            </div>
          </div>
        </div>

        <div className="d-flex flex-column" style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 200px)' }}>
          {loading ? (
            <div className="text-center small text-muted">Loading slides...</div>
          ) : (
            list.map((slide, index) => (
              <div 
                key={slide.id || index} 
                className={`slideCard ${String(slide.id) === id ? 'selected-card' : ''}`} // إضافة الكلاس لو الـ id متطابق
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/SlideEditor/${slide.id}`)}
              >
                <div className='p-3'>
                  <div className='d-flex align-items-center justify-content-center my-2'>
                    <div>
                      <p className='mb-2 small text-truncate' style={{ maxWidth: '140px' }}>
                        {slide.name || 'Untitled Slide'}
                      </p>
                      <img 
                        src={slide.thumbnail || "https://picsum.photos/200/120"} 
                        className="img-fluid rounded-3" 
                        alt="slide"
                        style={{ width: '200px', height: '120px', objectFit: 'cover' }}
                      />
                    </div>
                    <div>
                      <span className='p-1 SlideNum-bg ms-2'>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}

          {!loading && list.length === 0 && (
            <div className="text-center small text-muted">No slides found</div>
          )}
        </div>

      </div>
    </>
  )
}

export default RightSidebar;