// frontend/src/pages/auth/Register.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService.js';
import { isValidEmail, isValidPassword } from '../../utils/validators.js';

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!form.name.trim()) { setError('Name is required'); return; }
        if (!isValidEmail(form.email)) { setError('Invalid email'); return; }
        if (!isValidPassword(form.password)) { setError('Password must be 8+ chars with a number'); return; }
        setIsLoading(true);
        try {
            await authService.register(form);
            navigate('/onboarding');
        } catch (err) {
            setError(err.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-text-primary">TickerClone</h1>
                    <p className="text-text-muted mt-2">Create your free account</p>
                </div>
                <div className="card space-y-4">
                    {error && <div className="bg-loss-red/10 border border-loss-red/30 rounded-lg px-4 py-3 text-loss-red text-sm">{error}</div>}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs text-text-secondary mb-1.5">Full Name</label>
                            <input id="name" type="text" className="input" placeholder="Rahul Sharma"
                                value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                        </div>
                        <div>
                            <label className="block text-xs text-text-secondary mb-1.5">Email</label>
                            <input id="email" type="email" className="input" placeholder="you@example.com"
                                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                        </div>
                        <div>
                            <label className="block text-xs text-text-secondary mb-1.5">Password</label>
                            <input id="password" type="password" className="input" placeholder="Min 8 chars, one number"
                                value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
                        </div>
                        <button id="register-submit" type="submit" disabled={isLoading} className="btn-primary btn w-full mt-2">
                            {isLoading ? 'Creating…' : 'Create Account'}
                        </button>
                    </form>
                    <p className="text-center text-sm text-text-muted">
                        Already have an account? <Link to="/login" className="text-accent-blue hover:underline">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
