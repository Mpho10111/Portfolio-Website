import { FiArrowDown, FiBarChart2, FiCode, FiLayers } from 'react-icons/fi';
import { site } from '../data/site';

const interests = [[FiCode, 'Computer Science'], [FiBarChart2, 'Business Analytics'], [FiLayers, 'Product Management']];

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="welcome-heading">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-visual">
        <div className="portrait-frame"><img className="portrait-main" src={site.portrait} alt="Mpho Murashiwa wearing a silver headwrap and silver shawl" fetchPriority="high" /></div>
      </div>
      <div className="hero-inner container">
        <div className="hero-copy">
          <p className="eyebrow">HELLO, I'M MPHO MURASHIWA.</p>
          <h1 id="welcome-heading">
            <span>I build with technology.</span>
            <span>I think with data.</span>
            <span>I care about <em>impact.</em></span>
          </h1>
          <p className="hero-description">{site.introduction}</p>
        </div>
        <div className="hero-bottom">
          <ul className="hero-interests" aria-label="Professional interests">
            {interests.map(([Icon, label]) => <li key={label}><Icon aria-hidden="true" /><span>{label}</span></li>)}
          </ul>
          <a className="scroll-cue" href="#career-focus">SCROLL TO EXPLORE <FiArrowDown aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
