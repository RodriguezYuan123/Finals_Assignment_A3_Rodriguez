export default function About() {
  return (
    <div className="glass-panel" style={{ marginTop: '2rem' }}>
      <h1>About Me</h1>
      <p>Hello! I am exploring modern front-end technologies like React, TypeScript, and state management via Context.</p>
      <p>This module demonstrates a progressive component assembly utilizing modular components to structure clean code interfaces.</p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div className="glass-panel" style={{ flex: 1, minWidth: '200px' }}>
          <h3>Developer</h3>
          <p>Writing clean, maintainable, and type-safe code.</p>
        </div>
        <div className="glass-panel" style={{ flex: 1, minWidth: '200px' }}>
          <h3>Designer</h3>
          <p>Applying modern glassmorphism and beautiful theming.</p>
        </div>
      </div>
    </div>
  );
}
