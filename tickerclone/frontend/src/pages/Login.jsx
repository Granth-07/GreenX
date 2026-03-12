// frontend/src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/shared/Input.jsx';
import Button from '../components/shared/Button.jsx';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API login
        await new Promise(r => setTimeout(r, 1000));
        setLoading(false);
        // Redirect to dashboard on success
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-bg-base flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shrink-0 shadow-lg shadow-accent-blue/20">
                        <span className="text-white font-bold text-xl leading-none tracking-tighter">TC</span>
                    </div>
                </div>
                <h2 className="text-center text-3xl font-bold tracking-tight text-text-primary">
                    Sign in to your account
                </h2>
                <p className="mt-2 text-center text-sm text-text-muted">
                    Your complete portfolio and market analysis platform
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-bg-surface py-8 px-4 shadow-xl shadow-black/5 sm:rounded-2xl sm:px-10 border border-border-color">
                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div className="relative">
                            <Mail className="absolute left-3 top-[34px] text-text-muted" size={18} />
                            <Input
                                label="Email address"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="pl-10 h-11 bg-bg-elevated"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-3 top-[34px] text-text-muted" size={18} />
                            <Input
                                label="Password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="pl-10 h-11 bg-bg-elevated"
                                placeholder="••••••••"
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 rounded border-border-color bg-bg-elevated text-accent-blue focus:ring-accent-blue focus:ring-offset-bg-surface"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-text-secondary">
                                    Remember me
                                </label>
                            </div>

                            <div className="text-sm">
                                <a href="#forgot" className="font-semibold text-accent-blue hover:text-blue-400 transition-colors">
                                    Forgot password?
                                </a>
                            </div>
                        </div>

                        <Button type="submit" loading={loading} className="w-full h-11 text-base group">
                            Sign in <ArrowRight size={18} className="ml-2 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm">
                        <span className="text-text-muted">Don't have an account? </span>
                        <a href="/register" className="font-semibold text-accent-blue hover:text-blue-400 transition-colors" onClick={(e) => { e.preventDefault(); navigate('/register'); }}>
                            Create one now
                        </a>
                    </div>
                </div>
                
                {/* Demo Mode Notice */}
                <div className="mt-6 text-center">
                    <p className="text-xs text-text-muted/70 flex items-center justify-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-gain-green animate-pulse"></span>
                        Running in Demo Mode. Use any credentials to sign in.
                    </p>
                </div>
            </div>
        </div>
    );
}
