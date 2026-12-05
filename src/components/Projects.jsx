import { useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from 'react-icons/fi';
import { selectedProjects } from '../data/site';
import useProjectTrack from '../hooks/useProjectTrack';
import ProjectGallery from './ProjectGallery';
import ProjectImageViewer from './ProjectImageViewer';
import './Projects.css';

export default function Projects() {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [image, setImage] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const { viewportRef, trackRef, start, move, reveal, pointerDown, pointerMove, pointerEnd, clickCapture } = useProjectTrack(paused || hovered || focused || reducedMotion || !!image, selectedProjects.length);
  return (
    <section id="projects" className="selected-work" aria-labelledby="selected-work-heading" onFocusCapture={event => { setFocused(true); reveal(event); }} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="container work-heading-row">
        <div><p className="work-eyebrow">02 / SELECTED WORK</p><h2 id="selected-work-heading">Putting it into practice<span>.</span></h2></div>
        <div className="work-track-controls" role="group" aria-label="Project exhibition navigation">
          <button onClick={() => move(-1, reducedMotion)} aria-label="Previous project"><FiChevronLeft aria-hidden="true" /></button>
          <button onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume exhibition' : 'Pause exhibition'} aria-pressed={paused} disabled={reducedMotion} title={reducedMotion ? 'Automatic movement disabled by your reduced motion preference' : undefined}>{paused || reducedMotion ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}</button>
          <button onClick={() => move(1, reducedMotion)} aria-label="Next project"><FiChevronRight aria-hidden="true" /></button>
        </div>
      </div>
      <div ref={viewportRef} className="work-viewport" aria-label="Selected project exhibition" onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }} onPointerLeave={() => setHovered(false)} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onClickCapture={clickCapture}>
        <div ref={trackRef} className="work-track">
          {selectedProjects.map((project, index) => <ProjectGallery key={project.id} project={project} position={(index - start + selectedProjects.length) % selectedProjects.length} onEnlarge={setImage} />)}
        </div>
      </div>
      <ProjectImageViewer image={image} onClose={() => setImage(null)} />
    </section>
  );
}
