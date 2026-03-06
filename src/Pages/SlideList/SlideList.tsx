import { faEdit, faSearch } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import "./SlideList.css"
import React from 'react'

type Props = {}
const slidesData = [
    { name: 'Pfizer - Global', type: 'Slide', status: 'Active' },
    { name: 'Merck - Group', type: 'master', status: 'Active' },
    { name: 'Sanofi - Group', type: 'popup', status: 'Active' },
    { name: 'AstraZeneca - Group', type: 'slide', status: 'Active' },
    { name: 'GSK - Group', type: 'slide', status: 'Inactive' },
  ];
const SlideList = (props: Props) => {
  return (
    <>
    <div className="container py-4 px-md-5 min-vh-100">
      <h2 className="mb-4 page-title">Slides</h2>

      {/* قسم البحث - Search Section */}
      <div className="search-card p-4 mb-5 shadow-sm">
        <div className="row align-items-end">
          <div className="col-md-9">
            <label className="form-label text-muted">Slide Name</label>
            <input type="text" className="form-control border-0 bg-white py-2 shadow-none" placeholder="Brand Name" />
          </div>
          <div className="col-md-3 mt-3 mt-md-0">
            <button className="btn search-btn w-100 py-2 text-white fw-bold d-flex align-items-center justify-content-center gap-2">
              <FontAwesomeIcon icon={faSearch} /> Search
            </button>
          </div>
        </div>
      </div>

      {/* قسم الجدول - Table Section */}
  
{/* <div className="slides-table-container">
 
  <div className="row g-2 d-none d-md-flex mb-2">
    <div className="col-md-4"><div className="header-cell w-100">slide Name</div></div>
    <div className="col-md-3"><div className="header-cell w-100 text-center">type</div></div>
    <div className="col-md-3"><div className="header-cell w-100 text-center">Status</div></div>
    <div className="col-md-2"><div className="header-cell w-100 text-center">Actions</div></div>
  </div>

 
  {slidesData.map((slide, index) => (
    <div className="row g-2 mb-2" key={index}>
      <div className="col-md-4 col-12">
        <div className="data-cell w-100">{slide.name}</div>
      </div>
      <div className="col-md-3 col-12">
        <div className="data-cell w-100 justify-content-center text-muted">{slide.type}</div>
      </div>
      <div className="col-md-3 col-12">
        <div className="data-cell w-100 justify-content-center text-muted">{slide.status}</div>
      </div>
      <div className="col-md-2 col-12">
        <div className="data-cell w-100 justify-content-center">
          <button className="btn p-0 border-0 text-secondary action-icon">
            <FontAwesomeIcon icon={faEdit} />
          </button>
        </div>
      </div>
    </div>
  ))}
</div> */}

{/* قسم الجدول - Table Section */}
<div className="table-responsive-wrapper"> {/* غلاف السكرول */}
  <div className="slides-table-container custom-min-width">
    
    {/* العناوين - Headers */}
    <div className="row g-2 mb-2 flex-nowrap"> {/* flex-nowrap تمنع العناصر تنزل تحت بعض */}
      <div className="col-4"><div className="header-cell w-100">slide Name</div></div>
      <div className="col-3"><div className="header-cell w-100 text-center">type</div></div>
      <div className="col-3"><div className="header-cell w-100 text-center">Status</div></div>
      <div className="col-2"><div className="header-cell w-100 text-center">Actions</div></div>
    </div>

    {/* صفوف البيانات - Data Rows */}
    {slidesData.map((slide, index) => (
      <div className="row g-2 mb-2 flex-nowrap" key={index}>
        <div className="col-4">
          <div className="data-cell w-100">{slide.name}</div>
        </div>
        <div className="col-3">
          <div className="data-cell w-100 justify-content-center text-muted">{slide.type}</div>
        </div>
        <div className="col-3">
          <div className="data-cell w-100 justify-content-center text-muted">{slide.status}</div>
        </div>
        <div className="col-2">
          <div className="data-cell w-100 justify-content-center">
            <button className="btn p-0 border-0 text-secondary action-icon">
              <FontAwesomeIcon icon={faEdit} />
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
      

      {/* الـ Pagination تحت */}
      <nav className="mt-5 d-flex justify-content-end">
        <ul className="pagination pagination-sm gap-1">
          <li className="page-item disabled"><span className="page-link border-0">Previous</span></li>
          <li className="page-item active"><span className="page-link">1</span></li>
          <li className="page-item"><span className="page-link">2</span></li>
          <li className="page-item"><span className="page-link">3</span></li>
          <li className="page-item"><span className="page-link border-0">Next</span></li>
        </ul>
      </nav>
    </div>
    </>
  )
}

export default SlideList