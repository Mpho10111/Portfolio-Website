import { useEffect, useRef, useState } from 'react';
import { FiX, FiZoomIn, FiZoomOut } from 'react-icons/fi';
import { recognition } from '../data/site';
import './Recognition.css';

function CertificateViewer({ certificate, onClose }) {
  const dialogRef = useRef(null);
  const stageRef = useRef(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const homepageY = window.scrollY;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    dialog.querySelector('.certificate-close').focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      window.scrollTo({ top: homepageY, behavior: 'instant' });
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const changeZoom = value => {
    setZoom(value);
    if (value === 1) stageRef.current.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  return <dialog ref={dialogRef} className="certificate-viewer" aria-labelledby="certificate-title" aria-describedby="certificate-help" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="certificate-content">
      <header className="certificate-header">
        <div><h3 id="certificate-title">{certificate.title}</h3><p>{certificate.result} · {certificate.year}</p>{certificate.pdfUrl && <a className="certificate-original" href={certificate.pdfUrl} target="_blank" rel="noopener noreferrer">Original PDF ↗</a>}</div>
        <button className="certificate-close" onClick={onClose} aria-label="Close certificate"><FiX aria-hidden="true" /></button>
      </header>
      <div className="certificate-toolbar" role="group" aria-label="Certificate zoom">
        <button onClick={() => setZoom(value => Math.max(1, value - .5))} disabled={zoom === 1} aria-label="Zoom out"><FiZoomOut aria-hidden="true" /></button>
        <output aria-live="polite" aria-label="Zoom level">{Math.round(zoom * 100)}%</output>
        <button onClick={() => setZoom(value => Math.min(3, value + .5))} disabled={zoom === 3} aria-label="Zoom in"><FiZoomIn aria-hidden="true" /></button>
        <button className="certificate-fit" onClick={() => changeZoom(1)}>Fit to view</button>
      </div>
      <p id="certificate-help">Zoom in for detail. Scroll or swipe to move around the enlarged certificate.</p>
      <div ref={stageRef} className="certificate-stage" tabIndex={0} role="region" aria-label="Certificate document; use arrow keys to pan when zoomed">
        <div className="certificate-canvas" style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}>
          <img src={certificate.src} alt={certificate.alt} draggable="false" />
        </div>
      </div>
    </div>
  </dialog>;
}

export default function Recognition() {
  const [certificate, setCertificate] = useState(null);
  return <>
    <section id="datathons" className="recognition" aria-labelledby="recognition-heading">
      <div className="container">
        <header className="recognition-heading"><p className="recognition-eyebrow">05 / RECOGNITION &amp; LEARNING</p><h2 id="recognition-heading">Milestones worth celebrating<span>.</span></h2></header>
        {recognition.groups.filter(group => group.entries.length > 0).map(group => <div className={`recognition-group recognition-${group.id}`} key={group.id}>
          <h3>{group.title}</h3>
          <div className="recognition-entries">{group.entries.map(item => <button key={item.id} className={`recognition-entry recognition-${item.accent || 'neutral'}`} onClick={() => setCertificate(item)} aria-haspopup="dialog" aria-label={`${item.title}, ${item.result}, ${item.year}. View certificate`}>
            <span className="recognition-result">{item.result}<span>{item.year}</span></span>
            <span className="recognition-name">{item.title}</span>
            {item.description && <span className="recognition-context">{item.description}</span>}
            {item.context && <span className="recognition-context">{item.context}</span>}
            <span className="recognition-cue" aria-hidden="true">View certificate ↗</span>
          </button>)}</div>
        </div>)}
      </div>
    </section>
    {certificate && <CertificateViewer certificate={certificate} onClose={() => setCertificate(null)} />}
  </>;
}
