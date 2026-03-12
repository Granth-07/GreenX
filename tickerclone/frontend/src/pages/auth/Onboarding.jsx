// frontend/src/pages/auth/Onboarding.jsx
import { useNavigate } from 'react-router-dom';

export default function Onboarding() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
            <div className="w-full max-w-md card text-center space-y-4">
                <div className="text-5xl">🎉</div>
                <h1 className="text-2xl font-bold text-text-primary">You're all set!</h1>
                <p className="text-text-muted text-sm">Welcome to TickerClone. Start exploring 4,600+ stocks and 5,000+ mutual funds.</p>
                <button id="go-to-dashboard" className="btn-primary btn w-full" onClick={() => navigate('/')}>
                    Go to Dashboard
                </button>
            </div>
        </div>
    );
}
