import { useScrollReveal } from '../hooks/useScrollReveal';

const achievements = [
  {
    icon: '🏆',
    title: 'TCS Excellence Award',
    desc: 'Recognized twice for outstanding performance and dedication in enterprise COBOL-to-Java modernization projects at TCS Digital.',
  },
  {
    icon: '💻',
    title: '140+ LeetCode Problems',
    desc: 'Consistently solving algorithmic challenges to sharpen DSA skills — focused on arrays, trees, graphs, and dynamic programming.',
  },
  {
    icon: '📚',
    title: 'Active Learner',
    desc: 'Continuously deepening expertise in Spring Boot, Kubernetes, Microservices Architecture, React.js, and System Design patterns.',
  },
];

export default function Achievements() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="section" id="achievements">
      <div className="container" ref={ref}>
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="section-terminal">
            <span className="prompt">$</span> cat achievements.log
          </div>
          <h2 className="section-title">Achievements</h2>
          <p className="section-subtitle">Milestones and recognitions along the way.</p>
        </div>

        <div className={`achievements-grid reveal ${isVisible ? 'visible' : ''} reveal-delay-2`}>
          {achievements.map((item, i) => (
            <div className="achievement-card" key={i}>
              <div className="achievement-icon">{item.icon}</div>
              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
