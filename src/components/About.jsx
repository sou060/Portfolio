import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="section" id="about">
      <div className="container" ref={ref}>
        <div className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="section-terminal">
            <span className="prompt">$</span> cat about.md
          </div>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">A quick overview of who I am and what I do.</p>
        </div>

        <div className={`about-content reveal ${isVisible ? 'visible' : ''} reveal-delay-2`}>
          <div className="about-text">
            <p>
              I'm a Java Backend Engineer at <strong>Tata Consultancy Services (TCS Digital)</strong>,
              where I specialize in modernizing legacy mainframe systems for Fortune 500 banking clients.
              My day-to-day involves translating COBOL to Java, debugging complex batch workloads, and
              ensuring data integrity across mission-critical BFSI transaction systems.
            </p>
            <p>
              Beyond enterprise modernization, I'm passionate about building cloud-native microservices
              with <strong>Spring Boot</strong>, designing distributed systems, and exploring AI-powered
              developer tooling. I believe in writing clean, testable code that scales — whether it's
              migrating a 500K-line legacy codebase or architecting a new SaaS platform from scratch.
            </p>
            <p>
              When I'm not coding, you'll find me solving problems on LeetCode, exploring system design
              patterns, or contributing to open-source projects.
            </p>
          </div>

          <div className="about-card">
            <div className="about-card-title">// Quick Facts</div>

            <div className="about-detail">
              <span className="about-detail-icon">🎓</span>
              <div>
                <div className="about-detail-label">Education</div>
                <div className="about-detail-value">B.Tech ECE — Asansol Engineering College, 2024</div>
              </div>
            </div>

            <div className="about-detail">
              <span className="about-detail-icon">💼</span>
              <div>
                <div className="about-detail-label">Current Role</div>
                <div className="about-detail-value">Systems Engineer at TCS Digital</div>
              </div>
            </div>

            <div className="about-detail">
              <span className="about-detail-icon">🏢</span>
              <div>
                <div className="about-detail-label">Domain</div>
                <div className="about-detail-value">BFSI — Enterprise Modernization</div>
              </div>
            </div>

            <div className="about-detail">
              <span className="about-detail-icon">📍</span>
              <div>
                <div className="about-detail-label">Location</div>
                <div className="about-detail-value">Kolkata, India</div>
              </div>
            </div>

            <div className="about-detail">
              <span className="about-detail-icon">⚡</span>
              <div>
                <div className="about-detail-label">Focus</div>
                <div className="about-detail-value">Spring Boot, Microservices, Cloud-Native</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
