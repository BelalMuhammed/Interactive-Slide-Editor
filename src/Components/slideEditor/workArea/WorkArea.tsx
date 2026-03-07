

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Rnd } from 'react-rnd';
import toast from 'react-hot-toast'; // استيراد التوست
import type { RootState } from '../../../store/store';
import { 
  updateElementPosition, 
  updateElementSize, 
  updateFontSize, 
  addElement, 
  deleteElement,
  setSlideContent 
} from '../../../features/slides/elementsSlice';
import api from "../../../api/axiosConfig";
import "./workArea.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCopy, faPaste, faTrashCan } from '@fortawesome/free-solid-svg-icons';

const WorkArea: React.FC = () => {
  const dispatch = useDispatch();
  
  const { items, backgroundUrl } = useSelector((state: RootState) => state.elements);
  const { currentSlideId } = useSelector((state: RootState) => state.currentSlide);

  const [contextMenu, setContextMenu] = useState<{ x: number, y: number, visible: boolean, elementId: string | number | null } | null>(null);
  const [copiedElement, setCopiedElement] = useState<any>(null);

  // جلب البيانات مع توست لتحميل البيانات
  useEffect(() => {
    const fetchSlideData = async () => {
      if (!currentSlideId) return;
      const loadToast = toast.loading("Loading slide assets...");
      try {
        const slideResponse = await api.get(`/slides-of-designer/${currentSlideId}`);
        const slideData = slideResponse.data;

        if (slideData.content && slideData.content.items && slideData.content.items.length > 0) {
          dispatch(setSlideContent({
            items: slideData.content.items,
            background: slideData.content.backgroundUrl || ""
          }));
        } else {
          const mediaResponse = await api.get(`/media-of-slide`);
          const slideMedia = mediaResponse.data.find((item: any) => String(item.slide_id) === String(currentSlideId));

          if (slideMedia) {
            const mappedElements = slideMedia.medias.map((m: any, index: number) => ({
              id: m.id,
              type: m.type,
              url: m.url,
              x: 50 + (index * 20), // إحداثيات أصغر لتناسب الشاشات الصغيرة
              y: 50 + (index * 20),
              width: 150,
              height: 100,
              z_index: index + 1,
              content: m.name,
              font_size: 20 
            }));
            dispatch(setSlideContent({ items: mappedElements, background: "" }));
          }
        }
        toast.dismiss(loadToast);
      } catch (error) {
        console.error("Error loading slide content:", error);
        toast.error("Failed to load slide.", { id: loadToast });
      }
    };
    fetchSlideData();
  }, [currentSlideId, dispatch]);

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
        x: copiedElement.x + 20,
        y: copiedElement.y + 20,
      };
      dispatch(addElement(newEl));
      toast.success("Element Pasted");
    } 
    
    if (contextMenu?.elementId) {
      const targetElement = items.find(el => el.id === contextMenu.elementId);
      if (action === 'copy' && targetElement) {
        setCopiedElement(targetElement);
        toast.success("Copied to clipboard", { icon: '📋' });
      } 
      else if (action === 'delete') {
        dispatch(deleteElement(contextMenu.elementId as string));
        toast.error("Element Deleted");
      }
    }
    setContextMenu(null);
  };

  return (
    <div 
      className="flex-grow-1 d-flex justify-content-center align-items-center bg-light p-3 overflow-auto"
      onContextMenu={(e) => handleContextMenu(e, null)}
      style={{ minHeight: '0' }} // لضمان عمل الـ overflow بشكل صحيح
    >
      <div
        id="slide-container"
        className="position-relative shadow-lg bg-white"
        style={{ 
          // --- إعدادات الـ Responsiveness ---
          width: '95%', 
          maxWidth: '900px', // الحد الأقصى للعرض
          aspectRatio: "16/10", // الحفاظ على أبعاد السلايد دائماً
          maxHeight: '85vh', // لا يتجاوز طول الشاشة
          // --------------------------------
          border: "1px solid #ddd", 
          margin: "0 auto", 
          overflow: "hidden",
          backgroundImage: backgroundUrl ? `url(${backgroundUrl})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {items.map((el) => (
          <Rnd
            key={el.id}
            size={{ width: el.width || 200, height: el.height || 150 }}
            position={{ x: el.x, y: el.y }}
            bounds="#slide-container"
            onDragStop={(_e, d) => {
              dispatch(updateElementPosition({ id: el.id, x: d.x, y: d.y }));
            }}
            onResizeStop={(_e, _dir, ref, _delta, position) => {
              const newWidth = parseInt(ref.style.width);
              const newHeight = parseInt(ref.style.height);

              dispatch(updateElementSize({ id: el.id, width: newWidth, height: newHeight }));
              dispatch(updateElementPosition({ id: el.id, x: position.x, y: position.y }));

              if (el.type === 'text') {
                const newFontSize = Math.round(newHeight * 0.4);
                dispatch(updateFontSize({ id: el.id, fontSize: newFontSize }));
              }
            }}
            onContextMenu={(e:any) => handleContextMenu(e, el.id)}
            style={{ 
              zIndex: el.z_index || 1,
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
                   fontSize: el.font_size ? `${el.font_size}px` : '24px',
                   color: el.color || '#000',
                   textAlign: 'center',
                   wordBreak: 'break-word',
                   overflow: 'hidden'
                }} 
                dangerouslySetInnerHTML={{ __html: el.content || 'Text' }} 
              />
            ) : (
              <img 
                src={el.url} 
                alt="element" 
                crossOrigin="anonymous"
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
              onClick={() => (copiedElement && handleAction('paste'))}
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