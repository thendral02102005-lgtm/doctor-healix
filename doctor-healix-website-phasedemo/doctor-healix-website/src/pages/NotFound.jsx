import { Link } from 'react-router-dom'
export default function NotFound(){return <div className="container section text-center"><h1 className="section-title">Page not found</h1><p className="muted">The page you're looking for may have moved.</p><Link className="btn btn-primary mt-6" to="/">Back to home</Link></div>}
