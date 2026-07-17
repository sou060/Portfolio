import { useScrollReveal } from '../hooks/useScrollReveal';
import skillsData from '../data/skills.json';

export default function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="section" id="skills">
      <div className="container" ref={ref}>
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="section-terminal">
            <span className="prompt">&gt;</span> const skills = [...]
          </div>
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">Technologies and tools I work with daily.</p>
        </div>

        <div className={`skills-grid reveal ${isVisible ? 'visible' : ''} reveal-delay-2`}>
          {skillsData.map((group, groupIdx) => (
            <div className="skill-group" key={group.group}>
              <div className="skill-group-title" style={{ color: group.color }}>
                <span className="skill-group-dot" style={{ background: group.color }}></span>
                {group.group}
              </div>

              {/* Animated proficiency bar */}
              <div className="skill-bar-track">
                <div
                  className={`skill-bar-fill ${isVisible ? 'animate' : ''}`}
                  style={{
                    background: `linear-gradient(90deg, ${group.color}, ${group.color}99)`,
                    width: isVisible ? `${75 + groupIdx * 4}%` : '0%',
                    transitionDelay: `${0.3 + groupIdx * 0.1}s`,
                  }}
                ></div>
              </div>

              <div className="skill-tags">
                {group.items.map((skill, i) => (
                  <span
                    className={`skill-tag ${isVisible ? 'skill-tag-animate' : ''}`}
                    key={skill}
                    style={{
                      background: `${group.color}12`,
                      color: group.color,
                      border: `1px solid ${group.color}25`,
                      transitionDelay: `${0.4 + i * 0.05}s`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
