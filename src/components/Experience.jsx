import { useScrollReveal } from '../hooks/useScrollReveal';
import experienceData from '../data/experience.json';

export default function Experience() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="section" id="experience">
      <div className="container" ref={ref}>
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="section-terminal">
            <span className="prompt">$</span> cat experience.log
          </div>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">Where I've worked and what I've built.</p>
        </div>

        <div className={`timeline reveal ${isVisible ? 'visible' : ''} reveal-delay-2`}>
          {experienceData.map((exp) => (
            <div className="timeline-item" key={exp.id}>
              <div className="timeline-dot"></div>

              <div className="timeline-header">
                <span className="timeline-company">{exp.company}</span>
                <span className="timeline-badge">{exp.badge}</span>
              </div>

              <div className="timeline-meta">
                <span>{exp.role}</span>
                <span>•</span>
                <span>{exp.period}</span>
                <span>•</span>
                <span>{exp.location}</span>
              </div>

              <ul className="timeline-bullets">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
