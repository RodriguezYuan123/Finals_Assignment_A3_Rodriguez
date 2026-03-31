export default function Home() {
  return (
    <div className="hero">
      <h1>Welcome to My Portolio</h1>
      <p>I'm Jasper Rodriguez, a passionate developer building modern web architectures.</p>
      
      <div className="glass-panel" style={{ marginTop: '2rem' }}>
        <h2>Core Concepts</h2>
        <p>This application was built utilizing React + TypeScript on Vite. Phase 1 focuses heavily on routing and base components, followed by context implementation.</p>
        <button className="btn btn-primary">Download Resume</button>
      </div>
    </div>
  );
}
