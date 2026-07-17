import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MarkdownRenderer from '../components/MarkdownRenderer';
import projectsData from '../data/projects.json';
import ERDiagramWidget from '../components/ERDiagramWidget';

export default function CaseStudyView() {
  const { slug } = useParams();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const project = projectsData.find(p => p.caseStudySlug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    
    fetch(`/content/projects/${slug}.md`)
      .then((res) => {
        if (!res.ok) throw new Error('Case study not found');
        return res.text();
      })
      .then((text) => {
        setContent(text);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, [slug]);

  if (!project || error) {
    return (
      <section className="section page-section">
        <div className="container">
          <h2 className="section-title">Case Study not found</h2>
          <p>This case study doesn't exist.</p>
          <Link to="/" className="btn btn-outline" style={{ marginTop: '1rem', display: 'inline-flex' }}>← Back to Home</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-header">
          <Link to="/#projects" className="back-link">← Back to Projects</Link>
          <div className="project-card-stack" style={{ marginTop: '1rem' }}>
            {project.stack.map(tech => (
              <span className="stack-tag" key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading-spinner">Loading case study...</div>
        ) : (
          <>
            <MarkdownRenderer content={content} />
            
            {/* If this is the KnowledgeHub AI project, embed the ER Diagram widget */}
            {slug === 'knowledgehub-ai' && (
              <div className="widget-container" style={{ marginTop: '3rem' }}>
                <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Database Schema</h3>
                <ERDiagramWidget />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
