import { useScrollReveal } from '../hooks/useScrollReveal';
import GitHubActivity from './GitHubActivity';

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

        <div className={`about-content reveal ${isVisible ? 'visible' : ''} reveal-delay-2`} style={{ display: 'grid', gap: '3rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <div className="about-text">
            <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
              I'm a Java Backend Engineer at <strong>Tata Consultancy Services (TCS Digital)</strong>,
              where I specialize in modernizing legacy mainframe systems for Fortune 500 banking clients.
              My day-to-day involves translating COBOL to Java, debugging complex batch workloads, and
              ensuring data integrity across mission-critical BFSI transaction systems.
            </p>
            <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
              Beyond enterprise modernization, I'm passionate about building cloud-native microservices
              with <strong>Spring Boot</strong>, designing distributed systems, and exploring AI-powered
              developer tooling. I believe in writing clean, testable code that scales.
            </p>
            <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
              When I'm not coding, you'll find me solving problems on LeetCode, exploring system design
              patterns, or contributing to open-source projects.
            </p>
            
            <div className="education-box" style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
              <h3 className="education-title" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Education</h3>
              <p className="education-degree" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>B.Tech in Electronics & Communication</p>
              <p className="education-school" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Asansol Engineering College • 2024</p>
            </div>
          </div>
          
          <div>
            <GitHubActivity username="sou060" />
          </div>
        </div>
      </div>
    </section>
  );
}
