import { useEffect, useRef, useState } from 'react';
import { journey } from '../data/site';
import { JourneyTeaser, LiftScene, DataScene, PlanningScene } from './JourneyIllustrations';
import './Journey.css';

const scenes = [LiftScene, DataScene, PlanningScene];

export default function Journey() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const scroller = scrollRef.current;
    const homepageY = window.scrollY;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    dialog.querySelector('.journey-close').focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
    scroller.scrollTop = 0;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { root: scroller, threshold: .18 });
    scroller.querySelectorAll('.journey-chapter').forEach(chapter => observer.observe(chapter));
    return () => {
      observer.disconnect();
      dialog.close();
      document.body.style.overflow = previousOverflow;
      window.scrollTo({ top: homepageY, behavior: 'instant' });
    };
  }, [open]);

  return (
    <>
      <section id="journey" className="journey-preview" aria-labelledby="journey-preview-heading">
        <div className="container journey-preview-inner">
          <div className="journey-preview-copy">
            <p className="journey-eyebrow">{journey.label}</p>
            <h2 id="journey-preview-heading">{journey.title}<span>.</span></h2>
            <p className="journey-preview-text">{journey.preview}</p>
            <button className="button button-secondary" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-controls="journey-reader">Read my story ↗</button>
          </div>
          <JourneyTeaser />
        </div>
      </section>
      <dialog id="journey-reader" ref={dialogRef} className="journey-reader" aria-labelledby="journey-story-heading" onCancel={event => { event.preventDefault(); setOpen(false); }}>
        {open && <div ref={scrollRef} className="journey-reader-scroll" tabIndex={0} aria-label="My Journey story — scroll to read all three chapters">
          <div className="journey-reader-bar">
            <div className="container journey-reader-bar-inner">
              <span className="journey-eyebrow">{journey.label}</span>
              <button className="journey-close" onClick={() => setOpen(false)} autoFocus aria-label="Close story and return to homepage">Close story <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5 L15 15 M15 5 L5 15" /></svg></button>
            </div>
          </div>
          <article className="container journey-story">
            <header className="journey-story-intro"><h2 id="journey-story-heading">{journey.title}<span>.</span></h2></header>
            <div className="journey-chapters">
              <svg className="journey-thread" viewBox="0 0 1200 1800" preserveAspectRatio="none" aria-hidden="true"><path d="M942 90 C1124 286 925 410 700 481 S140 565 194 801 S801 942 966 1204 S1101 1571 804 1738" /></svg>
              {journey.chapters.map((chapter, index) => {
                const Scene = scenes[index];
                return <section key={chapter.id} className={`journey-chapter journey-chapter--${chapter.id}`} aria-labelledby={`journey-${chapter.id}-heading`}>
                  <div className="journey-chapter-copy">
                    <p className="journey-eyebrow">CHAPTER {String(index + 1).padStart(2, '0')}</p>
                    <h3 id={`journey-${chapter.id}-heading`}>{chapter.title}</h3>
                    {chapter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <div className="journey-chapter-art"><Scene /></div>
                </section>;
              })}
            </div>
            <footer className="journey-ending"><p>{journey.ending[0]}</p><p>{journey.ending[1]}</p></footer>
          </article>
        </div>}
      </dialog>
    </>
  );
}
