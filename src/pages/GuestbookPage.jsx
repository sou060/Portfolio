import { useState, useEffect } from 'react';
import { useToast } from '../hooks/useToast';

export default function GuestbookPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, showToast] = useToast();

  const fetchEntries = () => {
    fetch('http://localhost:8080/api/guestbook')
      .then(res => res.json())
      .then(data => {
        setEntries(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching guestbook:", err);
        setLoading(false);
        // Silently fail if backend is down, just show empty
      });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchEntries();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      showToast('Name and message are required!', 'error');
      return;
    }

    setSubmitting(true);
    fetch('http://localhost:8080/api/guestbook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message })
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to post');
        return res.json();
      })
      .then(newEntry => {
        setEntries([newEntry, ...entries]);
        setName('');
        setMessage('');
        showToast('Message posted successfully!');
        setSubmitting(false);
      })
      .catch(err => {
        console.error(err);
        showToast('Failed to connect to backend. Is it running?', 'error');
        setSubmitting(false);
      });
  };

  return (
    <section className="section page-section">
      <div className="container" style={{ maxWidth: '600px' }}>
        <h2 className="section-title">Guestbook</h2>
        <p className="section-subtitle">Leave a message! This is a live demonstration of the Spring Boot backend.</p>

        <form onSubmit={handleSubmit} className="guestbook-form" style={{ marginBottom: '3rem' }}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)' }}>Name</label>
            <input 
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              className="form-input" 
              placeholder="John Doe"
              disabled={submitting}
              style={{ width: '100%', padding: '0.8rem', background: 'var(--bg-primary)', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: 'var(--radius)' }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)' }}>Message</label>
            <textarea 
              value={message}
              onChange={e => setMessage(e.target.value)}
              className="form-input" 
              placeholder="Great portfolio!"
              disabled={submitting}
              style={{ width: '100%', padding: '0.8rem', background: 'var(--bg-primary)', border: '1px solid var(--border)', color: 'var(--text-primary)', borderRadius: 'var(--radius)', minHeight: '100px', resize: 'vertical' }}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Posting...' : 'Sign Guestbook'}
          </button>
        </form>

        <div className="guestbook-entries">
          {loading ? (
            <div className="loading-spinner">Loading entries...</div>
          ) : entries.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No messages yet. Be the first!</p>
          ) : (
            entries.map(entry => (
              <div key={entry.id} className="guestbook-entry" style={{ background: 'var(--bg-surface)', padding: '1rem', borderRadius: 'var(--radius)', marginBottom: '1rem', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--accent)' }}>{entry.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{new Date(entry.createdAt).toLocaleDateString()}</span>
                </div>
                <p style={{ margin: 0, color: 'var(--text-primary)' }}>{entry.message}</p>
              </div>
            ))
          )}
        </div>
      </div>
      
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
    </section>
  );
}
