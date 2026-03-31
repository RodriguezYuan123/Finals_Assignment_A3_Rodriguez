import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="hero" style={{ padding: '8rem 0' }}>
      <h1 style={{ fontSize: '4rem' }}>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for was not found in our infrastructure.</p>
      <Link to="/" className="btn btn-primary">Return to Home</Link>
    </div>
  );
}
