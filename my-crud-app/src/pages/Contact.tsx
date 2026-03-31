export default function Contact() {
  return (
    <div className="glass-panel" style={{ marginTop: '2rem', maxWidth: '600px', margin: '2rem auto' }}>
      <h1>Contact Me</h1>
      <p>Feel free to reach out to me for collaborations and projects!</p>
      
      {/* We will enhance this with react-hook-form in finals_a3 */}
      <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="sender">Sender Name</label>
          <input 
            type="text" 
            id="sender" 
            placeholder="Your Name" 
            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="message">Message</label>
          <textarea 
            id="message" 
            rows={5} 
            placeholder="Your Message..."
            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)' }}
          />
        </div>
        <button type="button" className="btn btn-primary" style={{ marginTop: '1rem' }}>Send Message</button>
      </form>
    </div>
  );
}
