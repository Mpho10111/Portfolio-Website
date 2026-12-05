import { FiCode, FiBarChart2, FiLayers } from 'react-icons/fi';
import { toolkit } from '../data/site';
import './Skills.css';

// Reuse the site's existing outline icon library.
const icons = { build: FiCode, understand: FiBarChart2, shape: FiLayers };

export default function Skills() {
  return <section id="skills" className="toolkit" aria-labelledby="toolkit-heading">
    <div className="container">
      <header className="toolkit-heading">
        <p className="toolkit-eyebrow">{toolkit.label}</p>
        <h2 id="toolkit-heading">{toolkit.heading}<span>.</span></h2>
      </header>
      <div className="toolkit-columns">
        {toolkit.columns.map(column => {
          const Icon = icons[column.id];
          return <article className="toolkit-column" key={column.id} style={{ '--toolkit-accent': column.accent }} aria-labelledby={`toolkit-${column.id}`}>
            <header className="toolkit-column-heading">
              <Icon aria-hidden="true" />
              <div><h3 id={`toolkit-${column.id}`}>{column.title}</h3><p>{column.subtitle}</p></div>
            </header>
            <dl>{column.groups.map(group => <div className="toolkit-group" key={group.label}><dt>{group.label}</dt><dd>{group.skills.join(', ')}</dd></div>)}</dl>
          </article>;
        })}
      </div>
      <div className="toolkit-interpersonal"><h3>{toolkit.interpersonal.label}</h3><ul>{toolkit.interpersonal.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>
    </div>
  </section>;
}
