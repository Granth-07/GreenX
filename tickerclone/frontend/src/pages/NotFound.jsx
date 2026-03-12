// frontend/src/pages/NotFound.jsx
import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-bg-primary flex items-center justify-center">
            <div className="text-center">
                <p className="text-7xl font-price font-bold text-text-muted">404</p>
                <h1 className="text-2xl font-bold text-text-primary mt-4">Page not found</h1>
                <p className="text-text-muted mt-2">This page doesn't exist or has been moved.</p>
                <Link to="/" className="btn-primary btn mt-6 inline-flex">← Back to Dashboard</Link>
            </div>
        </div>
    );
}
