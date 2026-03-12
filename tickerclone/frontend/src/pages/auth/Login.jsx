// frontend/src/pages/auth/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { isValidEmail, isValidPassword } from '../../utils/validators.js';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!isValidEmail(form.email)) { setError('Invalid email address'); return; }
        if (!isValidPassword(form.password)) { setError('Password must be 8+ chars with a number'); return; }
        setIsLoading(true);
        try {
            await login(form);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-text-primary">TickerClone</h1>
                    <p className="text-text-muted mt-2">Sign in to your account</p>
                </div>
                <div className="card space-y-5">
                    {error && <div className="bg-loss-red/10 border border-loss-red/30 rounded-lg px-4 py-3 text-loss-red text-sm">{error}</div>}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs text-text-secondary mb-1.5">Email</label>
                            <input id="email" type="email" className="input" placeholder="you@example.com"
                                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                        </div>
                        <div>
                            <label className="block text-xs text-text-secondary mb-1.5">Password</label>
                            <input id="password" type="password" className="input" placeholder="••••••••"
                                value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
                        </div>
                        <button id="login-submit" type="submit" disabled={isLoading} className="btn-primary btn w-full mt-2">
                            {isLoading ? 'Signing in…' : 'Sign in'}
                        </button>
                    </form>
                    <p className="text-center text-sm text-text-muted">
                        Don't have an account? <Link to="/register" className="text-accent-blue hover:underline">Create one</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
