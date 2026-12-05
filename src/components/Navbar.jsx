import { useEffect, useRef, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { site } from '../data/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const toggle = useRef(null);
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    const update = () => {
      const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
      const visible = sections.map(section => {
        const rect = section.getBoundingClientRect();
        return { id: section.id, height: Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, headerBottom)) };
      }).sort((a, b) => b.height - a.height);
      setActive(visible[0]?.height > 0 ? visible[0].id : null);
    };
    const escape = event => {
      if (event.key === 'Escape' && toggle.current?.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.current.focus(); }
    };
    const media = window.matchMedia('(min-width: 901px)');
    const close = () => setOpen(false);
    update();
    const resizeObserver = new ResizeObserver(update);
    sections.forEach(section => resizeObserver.observe(section));
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('keydown', escape);
    media.addEventListener('change', close);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      resizeObserver.disconnect();
      window.removeEventListener('keydown', escape);
      media.removeEventListener('change', close);
    };
  }, []);
  return (
    <header className="site-header">
      <nav className="site-nav container" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Mpho Murashiwa — home" onClick={() => setOpen(false)}>mpho<span>.</span></a>
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation-links" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <ul id="navigation-links" className={`nav-links${open ? ' is-open' : ''}`}>
          {[['home', 'Home'], ['projects', 'Projects']].map(([id, label]) => <li key={id}><a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a></li>)}
          <li><a href="#journey" aria-current={active === 'journey' ? 'location' : undefined} onClick={() => setOpen(false)}>My Journey</a></li>
          <li><a href="#skills" aria-current={active === 'skills' ? 'location' : undefined} onClick={() => setOpen(false)}>Skills</a></li>
          <li><a href="#contact" aria-current={active === 'contact' ? 'location' : undefined} onClick={() => setOpen(false)}>Contact</a></li>
          <li className="nav-cv">{site.cvUrl ? <a className="cv-button" href={site.cvUrl} target="_blank" rel="noopener noreferrer">View CV ↗</a> : <button className="cv-button" disabled title="CV will be available soon">View CV ↗<span className="sr-only"> — coming soon</span></button>}</li>
        </ul>
      </nav>
    </header>
  );
}
