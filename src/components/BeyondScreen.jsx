import { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { beyondScreen } from '../data/site';
import './BeyondScreen.css';

export default function BeyondScreen() {
  const [category, setCategory] = useState(null);
  const [index, setIndex] = useState(0);
  const dialogRef = useRef(null);
  const image = category?.images[index];
  const changeImage = direction => setIndex(value => (value + direction + category.images.length) % category.images.length);

  useEffect(() => {
    if (!category) return;
    const dialog = dialogRef.current;
    const homepageY = window.scrollY;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    dialog.querySelector('.beyond-close').focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      window.scrollTo({ top: homepageY, behavior: 'instant' });
    };
  }, [category]);

  return (
    <>
      <section id="beyond-the-screen" className="beyond-screen" aria-labelledby="beyond-heading">
        <div className="container">
          <header className="beyond-heading">
            <p className="beyond-eyebrow">{beyondScreen.label}</p>
            <h2 id="beyond-heading">{beyondScreen.title}<span>.</span></h2>
            <p className="beyond-introduction">{beyondScreen.description}</p>
          </header>
          <div className="beyond-grid">
            {beyondScreen.categories.map(item => <button key={item.id} className="beyond-tile" data-category={item.id} onClick={() => { setIndex(0); setCategory(item); }} aria-labelledby={`beyond-${item.id}-title`} aria-describedby={`beyond-${item.id}-caption`} aria-haspopup="dialog" aria-controls="beyond-gallery">
              <img src={item.images[0].src} alt={item.images[0].alt} loading="lazy" width="600" height="180" />
              <span className="beyond-tile-copy">
                <span className="beyond-tile-title" id={`beyond-${item.id}-title`}>{item.title}</span>
                <span className="beyond-tile-caption" id={`beyond-${item.id}-caption`}>{item.caption}</span>
                <span className="beyond-tile-cue" aria-hidden="true">View more ↗</span>
              </span>
            </button>)}
          </div>
        </div>
      </section>
      <dialog id="beyond-gallery" ref={dialogRef} className="beyond-gallery" aria-labelledby="beyond-gallery-title" onCancel={event => { event.preventDefault(); setCategory(null); }} onClick={event => { if (event.target === event.currentTarget) setCategory(null); }} onKeyDown={event => {
        if (!category || category.images.length < 2) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); changeImage(event.key === 'ArrowLeft' ? -1 : 1); }
      }}>
        {category && <div className="beyond-gallery-content">
          <header className="beyond-gallery-header">
            <h3 id="beyond-gallery-title">{category.title}</h3>
            <button className="beyond-close" onClick={() => setCategory(null)} aria-label={`Close ${category.title} gallery`}><FiX aria-hidden="true" /></button>
          </header>
          <figure className="beyond-figure">
            <div className="beyond-gallery-photo"><img key={image.src} src={image.src} alt={image.alt} /></div>
            <figcaption aria-live="polite" aria-atomic="true">
              <span className="beyond-image-caption">{image.caption}</span>
              <span className="beyond-category-caption">{category.caption}</span>
            </figcaption>
          </figure>
          <div className="beyond-gallery-navigation" role="group" aria-label={`${category.title} photo navigation`}>
            {category.images.length > 1 && <button onClick={() => changeImage(-1)} aria-label="Previous photo"><FiChevronLeft aria-hidden="true" /></button>}
            <span className="beyond-photo-count" aria-live="polite" aria-atomic="true">{index + 1} / {category.images.length}</span>
            {category.images.length > 1 && <button onClick={() => changeImage(1)} aria-label="Next photo"><FiChevronRight aria-hidden="true" /></button>}
          </div>
        </div>}
      </dialog>
    </>
  );
}
