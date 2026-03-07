

// // export default WorkArea;
// import React, { useState, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { Rnd } from 'react-rnd';
// import type { RootState } from '../../../store/store';
// import { 
//   updateElementPosition, 
//   updateElementSize, 
//   addElement, 
//   deleteElement 
// } from '../../../features/slides/elementsSlice';
// import "./workArea.css";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCopy, faPaste, faTrashCan } from '@fortawesome/free-solid-svg-icons';

// const WorkArea: React.FC = () => {
//   const { items, backgroundUrl } = useSelector((state: RootState) => state.elements);
//   const dispatch = useDispatch();

//   const [contextMenu, setContextMenu] = useState<{ x: number, y: number, visible: boolean, elementId: string | null } | null>(null);
//   const [copiedElement, setCopiedElement] = useState<any>(null);

//   useEffect(() => {
//     const handleClick = () => setContextMenu(null);
//     window.addEventListener('click', handleClick);
//     return () => window.removeEventListener('click', handleClick);
//   }, []);

//   // تعديل الـ Event ليكون أي نوع لتجنب تضارب مكتبة Rnd
//   const handleContextMenu = (e: any, id: string | null) => {
//     e.preventDefault();
//     e.stopPropagation(); // منع وصول الكليك للي تحت العنصر
//     setContextMenu({
//       x: e.clientX,
//       y: e.clientY,
//       visible: true,
//       elementId: id
//     });
//   };

//   const handleAction = (action: 'copy' | 'paste' | 'delete') => {
//     // حالة الـ Paste: لو فيه عنصر منسوخ، ضيفه في مكان الماوس أو بإزاحة
//     if (action === 'paste' && copiedElement) {
//       const newEl = {
//         ...copiedElement,
//         id: Math.random().toString(36).substr(2, 9),
//         x: copiedElement.x + 40,
//         y: copiedElement.y + 40,
//       };
//       dispatch(addElement(newEl));
//     } 
    
//     // حالات الـ Copy و Delete: محتاجة يكون فيه عنصر محدد
//     if (contextMenu?.elementId) {
//       const targetElement = items.find(el => el.id === contextMenu.elementId);
      
//       if (action === 'copy' && targetElement) {
//         setCopiedElement(targetElement);
//       } 
//       else if (action === 'delete') {
//         dispatch(deleteElement(contextMenu.elementId));
//       }
//     }
//     setContextMenu(null);
//   };

//   return (
//     <div 
//       className="flex-grow-1 d-flex justify-content-center align-items-center bg-light p-2 overflow-auto"
//       onContextMenu={(e) => handleContextMenu(e, null)} // كليك يمين على المساحة الفاضية للـ Paste
//     >
//       <div
//         id="slide-container"
//         className="position-relative shadow-lg bg-white"
//         style={{ width: '100%', maxWidth: '800px', aspectRatio: "16/10", border: "2px solid #ddd", margin: "0 auto", overflow: "hidden" }}
//       >
//         <img src={backgroundUrl} className="img-fluid w-100 h-100 position-absolute top-0 start-0" style={{ objectFit: "cover", zIndex: 0 }} alt="Slide Background" />

//         {items.map((el) => (
//           <Rnd
//             key={el.id}
//             size={{ width: el.width || 'auto', height: el.height || 'auto' }}
//             position={{ x: el.x, y: el.y }}
//             bounds="#slide-container"
            
//             // حل مشكلة النوع d.x و d.y
//             onDragStop={(_e, d) => {
//               dispatch(updateElementPosition({ id: el.id, x: d.x, y: d.y }));
//             }}
            
//             onResizeStop={(_e, _dir, ref, _delta, position) => {
//               dispatch(updateElementSize({
//                 id: el.id,
//                 width: ref.offsetWidth,
//                 height: ref.offsetHeight,
//               }));
//               dispatch(updateElementPosition({ id: el.id, x: position.x, y: position.y }));
//             }}
            
//             // حل مشكلة الـ onContextMenu
//             onContextMenu={(e:any) => handleContextMenu(e, el.id)}
            
//             style={{ 
//               zIndex: el.z,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center'
//             }}
//             className="rnd-element"
//           >
//             {el.type === 'text' ? (
//               <div 
//                 className="resizable-text-content" 
//                 style={{ width: '100%', height: '100%', cursor: 'move', display: 'flex', alignItems: 'center', justifyContent: 'center' }} 
//                 dangerouslySetInnerHTML={{ __html: el.content || '' }} 
//               />
//             ) : (
//               <img 
//                 src={el.url} 
//                 alt="element" 
//                 style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }} 
//               />
//             )}
//           </Rnd>
//         ))}

//         {/* {contextMenu?.visible && (
//           <div 
//             className="custom-context-menu shadow-sm border"
//             style={{ 
//               position: 'fixed', // تأكد إنها fixed عشان clientX/Y يشتغلوا صح
//               top: contextMenu.y, 
//               left: contextMenu.x,
//               zIndex: 9999,
//               backgroundColor: 'white'
//             }}
//           >
       
//             {contextMenu.elementId && (
//               <>
//                 <div className="menu-item" onClick={() => handleAction('copy')}>Copy Element</div>
//                   <hr className="m-1" />
//                 <div className="menu-item " onClick={() => handleAction('delete')}>Delete</div>
//                 <hr className="m-1" />
//               </>
//             )}
//             <div className={`menu-item ${!copiedElement ? 'disabled' : ''}`} onClick={() => handleAction('paste')}>Paste</div>
//           </div>
//         )} */}
//         {contextMenu?.visible && (
//   <div 
//     className="custom-context-menu shadow-sm border"
//     style={{ 
//       position: 'fixed', 
//       top: contextMenu.y, 
//       left: contextMenu.x,
//       zIndex: 9999,
//       backgroundColor: 'white',
//       borderRadius: '8px',
//       minWidth: '160px' 
//     }}
//   >
//     {contextMenu.elementId && (
//       <>
//         <div className="menu-item d-flex align-items-center" onClick={() => handleAction('copy')}>
//           <FontAwesomeIcon icon={faCopy} className="me-2 text-secondary" />
//           <span>Copy Element</span>
//         </div>
//           <hr className="m-1" />
//         <div className="menu-item d-flex align-items-center text-danger" onClick={() => handleAction('delete')}>
//           <FontAwesomeIcon icon={faTrashCan} className="me-2" />
//           <span>Delete</span>
//         </div>
        
//         <hr className="m-1" />
//       </>
//     )}
    
//     <div 
//       className={`menu-item d-flex align-items-center ${!copiedElement ? 'disabled' : ''}`} 
//       onClick={() => handleAction('paste')}
//     >
//       <FontAwesomeIcon icon={faPaste} className="me-2 text-secondary" />
//       <span>Paste</span>
//     </div>
//   </div>
// )}
//       </div>
//     </div>
//   );
// };

// export default WorkArea;


import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Rnd } from 'react-rnd';
import type { RootState } from '../../../store/store';
// تأكد من استيراد الأكشنز من ملفها الصحيح
import { 
  updateElementPosition, 
  updateElementSize, 
  addElement, 
  deleteElement 
} from '../../../features/slides/elementsSlice';
import "./workArea.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCopy, faPaste, faTrashCan } from '@fortawesome/free-solid-svg-icons';

const WorkArea: React.FC = () => {
  // الآن items و backgroundUrl سيأتيان من الـ store بعد شحنهما من الـ API
  const { items, backgroundUrl } = useSelector((state: RootState) => state.elements);
  const dispatch = useDispatch();

  const [contextMenu, setContextMenu] = useState<{ x: number, y: number, visible: boolean, elementId: string | number | null } | null>(null);
  const [copiedElement, setCopiedElement] = useState<any>(null);

  // إخفاء القائمة عند النقر في أي مكان
  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const handleContextMenu = (e: any, id: string | number | null) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      visible: true,
      elementId: id
    });
  };

  const handleAction = (action: 'copy' | 'paste' | 'delete') => {
    if (action === 'paste' && copiedElement) {
      const newEl = {
        ...copiedElement,
        id: `new-${Math.random().toString(36).substr(2, 5)}`,
        x: copiedElement.x + 30,
        y: copiedElement.y + 30,
      };
      dispatch(addElement(newEl));
    } 
    
    if (contextMenu?.elementId) {
      const targetElement = items.find(el => el.id === contextMenu.elementId);
      if (action === 'copy' && targetElement) {
        setCopiedElement(targetElement);
      } 
   else if (action === 'delete' && contextMenu.elementId !== null) {
   // تأكدنا إنه مش null وبنحوله لـ string لو الأكشن محتاج كدة
   dispatch(deleteElement(contextMenu.elementId as string));
}
    }
    setContextMenu(null);
  };

  return (
    <div 
      className="flex-grow-1 d-flex justify-content-center align-items-center bg-light p-2 overflow-auto"
      onContextMenu={(e) => handleContextMenu(e, null)}
    >
      <div
        id="slide-container"
        className="position-relative shadow-lg bg-white"
        style={{ 
          width: '100%', 
          maxWidth: '800px', 
          aspectRatio: "16/10", 
          border: "2px solid #ddd", 
          margin: "0 auto", 
          overflow: "hidden",
          backgroundImage: `url(${backgroundUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* تم نقل الخلفية لـ backgroundImage لضمان ثباتها خلف العناصر */}

        {items.map((el) => (
          <Rnd
            key={el.id}
            size={{ width: el.width || 200, height: el.height || 100 }}
            position={{ x: el.x, y: el.y }}
            bounds="#slide-container"
            onDragStop={(_e, d) => {
              dispatch(updateElementPosition({ id: el.id, x: d.x, y: d.y }));
            }}
            onResizeStop={(_e, _dir, ref, _delta, position) => {
              dispatch(updateElementSize({
                id: el.id,
                width: parseInt(ref.style.width),
                height: parseInt(ref.style.height),
              }));
              dispatch(updateElementPosition({ id: el.id, x: position.x, y: position.y }));
            }}
            onContextMenu={(e:any) => handleContextMenu(e, el.id)}
            style={{ 
              zIndex: el.z_index || el.z || 1, // دعم المسميين z_index و z
              border: '1px dashed transparent' 
            }}
            className="rnd-element"
          >
            {el.type === 'text' ? (
              <div 
                className="resizable-text-content w-100 h-100" 
                style={{ 
                   cursor: 'move', 
                   display: 'flex', 
                   alignItems: 'center', 
                   justifyContent: 'center',
                   fontSize: el.font_size ? `${el.font_size}px` : '16px',
                   color: el.color || '#000'
                }} 
                dangerouslySetInnerHTML={{ __html: el.content || 'Text' }} 
              />
            ) : (
              <img 
                src={el.url} 
                alt="element" 
                style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }} 
              />
            )}
          </Rnd>
        ))}

        {/* Context Menu */}
        {contextMenu?.visible && (
          <div 
            className="custom-context-menu shadow-sm border"
            style={{ 
              position: 'fixed', 
              top: contextMenu.y, 
              left: contextMenu.x,
              zIndex: 9999,
              backgroundColor: 'white',
              borderRadius: '8px',
              minWidth: '160px',
              padding: '5px'
            }}
          >
            {contextMenu.elementId && (
              <>
                <div className="menu-item py-2 px-3 d-flex align-items-center cursor-pointer" onClick={() => handleAction('copy')}>
                  <FontAwesomeIcon icon={faCopy} className="me-2 text-secondary" />
                  <span>Copy</span>
                </div>
                <div className="menu-item py-2 px-3 d-flex align-items-center text-danger cursor-pointer" onClick={() => handleAction('delete')}>
                  <FontAwesomeIcon icon={faTrashCan} className="me-2" />
                  <span>Delete</span>
                </div>
                <hr className="m-1" />
              </>
            )}
            <div 
              className={`menu-item py-2 px-3 d-flex align-items-center cursor-pointer ${!copiedElement ? 'text-muted opacity-50' : ''}`} 
              onClick={() => copiedElement && handleAction('paste')}
            >
              <FontAwesomeIcon icon={faPaste} className="me-2 text-secondary" />
              <span>Paste</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkArea;