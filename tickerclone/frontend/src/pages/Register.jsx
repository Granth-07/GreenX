// frontend/src/pages/Register.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/shared/Input.jsx';
import Button from '../components/shared/Button.jsx';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

export default function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API register
        await new Promise(r => setTimeout(r, 1200));
        setLoading(false);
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
                    Create your account
                </h2>
                <p className="mt-2 text-center text-sm text-text-muted">
                    Join thousands of investors tracking their portfolios
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-bg-surface py-8 px-4 shadow-xl shadow-black/5 sm:rounded-2xl sm:px-10 border border-border-color">
                    <form className="space-y-5" onSubmit={handleRegister}>
                        <div className="relative">
                            <User className="absolute left-3 top-[34px] text-text-muted" size={18} />
                            <Input
                                label="Full Name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="pl-10 h-11 bg-bg-elevated"
                                placeholder="Kunal Sharma"
                            />
                        </div>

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
                            <p className="mt-1.5 text-[10px] text-text-muted">Must be at least 8 characters long</p>
                        </div>

                        <Button type="submit" loading={loading} className="w-full h-11 text-base group mt-2">
                            Create Account <ArrowRight size={18} className="ml-2 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm">
                        <span className="text-text-muted">Already have an account? </span>
                        <a href="/login" className="font-semibold text-accent-blue hover:text-blue-400 transition-colors" onClick={(e) => { e.preventDefault(); navigate('/login'); }}>
                            Sign in instead
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
