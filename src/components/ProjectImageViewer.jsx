import { useEffect, useRef } from 'react';
import { FiX } from 'react-icons/fi';

export default function ProjectImageViewer({ image, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!image) { if (dialog.open) dialog.close(); return; }
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; if (dialog.open) dialog.close(); };
  }, [image]);
  return (
    <dialog ref={dialogRef} className="work-image-viewer" aria-labelledby="work-viewer-title" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      {image && <div className="work-viewer-content">
        <div className="work-viewer-header"><p id="work-viewer-title">{image.title} <span> / {image.caption}</span></p><button onClick={onClose} aria-label="Close enlarged image" autoFocus><FiX aria-hidden="true" /></button></div>
        <img src={image.src} alt={image.alt} />
      </div>}
    </dialog>
  );
}
