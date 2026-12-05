import { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiArrowUpRight } from 'react-icons/fi';

export default function ProjectGallery({ project, position, onEnlarge }) {
  const [index, setIndex] = useState(0);
  const image = project.images[index];
  const liveUrl = image.liveUrl || project.liveUrl;
  const change = direction => setIndex(value => (value + direction + project.images.length) % project.images.length);
  return (
    <article style={{ order: position }} className="work-panel" aria-label={project.title} data-project={project.id}>
      <button className="work-image-button" onClick={() => onEnlarge({ ...image, title: project.title })} aria-label={`Enlarge ${image.alt}`}>
        <img key={image.src} src={image.src} alt={image.alt} width="1672" height="941" draggable="false" />
        <span className="work-enlarge" aria-hidden="true"><FiMaximize2 /></span>
      </button>
      <div className="work-gallery-controls" role="group" aria-label={`${project.title} image gallery`}>
        <span className="work-caption" aria-live="polite" aria-atomic="true">{image.caption}</span>
        <div className="work-gallery-navigation">
          <button onClick={() => change(-1)} aria-label={`Previous ${project.title} image`}><FiChevronLeft aria-hidden="true" /></button>
          <div className="work-dots">
            {project.images.map((item, position) => <button key={item.src} onClick={() => setIndex(position)} aria-label={`Show ${item.caption} for ${project.title}`} aria-pressed={position === index}><span /></button>)}
          </div>
          <button onClick={() => change(1)} aria-label={`Next ${project.title} image`}><FiChevronRight aria-hidden="true" /></button>
        </div>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {liveUrl && <a className="work-project-link" href={liveUrl} target="_blank" rel="noopener noreferrer">{image.linkLabel || 'View project'} <FiArrowUpRight aria-hidden="true" /><span className="sr-only">: {project.title} (opens in a new tab)</span></a>}
      {project.caseStudyUrl && <a className="work-project-link" href={project.caseStudyUrl}>Read case study</a>}
    </article>
  );
}
