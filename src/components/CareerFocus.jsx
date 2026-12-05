import { useState } from 'react';
import { FiMousePointer } from 'react-icons/fi';
import { careerFocus } from '../data/site';
import './CareerFocus.css';

export default function CareerFocus() {
  const [selected, setSelected] = useState('me');
  const select = id => setSelected(id);
  const explanation = careerFocus.circles.find(circle => circle.id === selected) || careerFocus.default;
  const keyboardSelect = (event, id) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      select(id);
    }
  };
  const control = (id, label) => ({
    role: 'button',
    tabIndex: 0,
    'aria-label': label,
    'aria-pressed': selected === id,
    'aria-controls': 'career-focus-explanation',
    onClick: () => select(id),
    onKeyDown: event => keyboardSelect(event, id),
  });

  return (
    <section id="career-focus" className="career-focus" aria-labelledby="career-focus-heading">
      <div className="container">
        <p className="career-focus__eyebrow">{careerFocus.label}</p>
        <h2 id="career-focus-heading">{careerFocus.heading}<span>.</span></h2>
        <div className="career-focus__visual">
          <svg className="career-focus__diagram" viewBox="0 0 560 480" role="group" aria-label="Technology, Data, and People and Business overlap to define me">
            <defs>
              <marker id="career-arrowhead" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M1 1 L7 4 L1 7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            </defs>
            {careerFocus.circles.map(circle => (
              <g key={circle.id} className="career-focus__circle" style={{ '--circle-color': circle.color, '--circle-outline': circle.outline }} {...control(circle.id, circle.label)}>
                <circle cx={circle.cx} cy={circle.cy} r="140" />
                <text className={`career-focus__label${circle.id === 'people' ? ' career-focus__label--wide' : ''}`} x={circle.labelX} y={circle.labelY} textAnchor="middle" aria-hidden="true">{circle.label}</text>
              </g>
            ))}
            <g className="career-focus__person" {...control('me', 'Me: a little bit of all three')}>
              <rect className="career-focus__person-hit" x="232" y="182" width="96" height="96" rx="12" />
              <g className="career-focus__figure" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="280" cy="211" r="8" />
                <path d="M280 220 L279 244 M279.5 226 L266 236 M280 226 L294 234 M279 244 L267 260 M279 244 L292 260" />
              </g>
            </g>
            <path className="career-focus__arrow" d="M496 371 C526 327 433 293 437 328 C440 355 366 327 306 251" markerEnd="url(#career-arrowhead)" aria-hidden="true" />
            <g className="career-focus__annotation" {...control('me', 'Return to me: a little bit of all three')}>
              <rect x="468" y="368" width="74" height="58" rx="8" fill="transparent" />
              <text x="478" y="408" transform="rotate(-9 478 408)" aria-hidden="true">{careerFocus.annotation}</text>
            </g>
          </svg>
        </div>
        <p className="career-focus__hint"><FiMousePointer aria-hidden="true" />Pick a circle to get to know me.</p>
        <div id="career-focus-explanation" className="career-focus__explanation" aria-live="polite" aria-atomic="true">
          <div key={selected} className="career-focus__explanation-content" style={{ '--explanation-color': explanation.color || 'var(--color-text-primary)' }}>
            <h3>{explanation.heading}</h3>
            <p>{explanation.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
