import React from 'react'
// 1. استيراد المكون الأساسي
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import './RightSidebar.css'
// 2. استيراد الأيقونات اللي محتاجها بالظبط

type Props = {}

const RightSidebar = (props: Props) => {
  return (
    <>   <div className="border-start  flex-shrink-0" style={{ width: 260 }}>

        <div className='bg-light mx-2 mt-2  rounded-3 p-1 mb-4'>
 <h3  className='ms-3 h6 mb-4'>Slide Name</h3>
 <div className='d-flex aling-align-items-center '>
      <input
        className="form-control mb-3 rounded-2 me-2"
        placeholder="Slide name"
      />

      {/* <i className="fa-solid fa-magnifying-glass"></i> */}
<div>

</div>
      <FontAwesomeIcon icon={faMagnifyingGlass} className=" fs-5 bg-warning  py-2 px-3 rounded-2  text-white " />
 </div>
        </div>
     

    

      <div className="d-flex flex-column  ">
        <div className='slideCard'>
            <div className=' p-3'>

            <div className='d-flex align-items-center justify-content-center my-2'>
                <div>
                      <p className='mb-2 small'>slide name</p>
                        <img src="https://picsum.photos/200/120" className="img-fluid rounded-3" />
                </div>
  

    <div>
 <span className='p-1 SlideNum-bg ms-2'>01</span>
    </div>
   
            </div>
            </div>
          

        </div>
    
   

          <div className='slideCard'>
            <div className=' p-3'>

            <div className='d-flex align-items-center justify-content-center my-2'>
                <div>
                      <p className='mb-2 small'>slide name</p>
                        <img src="https://picsum.photos/200/120" className="img-fluid rounded-3" />
                </div>
  

    <div>
 <span className='p-1 SlideNum-bg ms-2'>01</span>
    </div>
   
            </div>
            </div>
          

        </div>

   <div className='slideCard'>
            <div className=' p-3'>

            <div className='d-flex align-items-center justify-content-center my-2'>
                <div>
                      <p className='mb-2 small'>slide name</p>
                        <img src="https://picsum.photos/200/120" className="img-fluid rounded-3" />
                </div>
  

    <div>
 <span className='p-1 SlideNum-bg ms-2'>01</span>
    </div>
   
            </div>
            </div>
          

        </div>
      </div>


    </div>
    </>
  )
}

export default RightSidebar