// frontend/src/components/shared/ErrorBoundary.jsx
import { Component } from 'react';

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }
    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }
    componentDidCatch(error, info) {
        console.error('ErrorBoundary caught:', error, info);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-bg-primary flex items-center justify-center p-6">
                    <div className="card max-w-md w-full text-center space-y-3">
                        <p className="text-4xl">⚠️</p>
                        <h2 className="text-lg font-bold text-text-primary">Something went wrong</h2>
                        <p className="text-text-muted text-sm">{this.state.error?.message}</p>
                        <button className="btn-primary btn" onClick={() => window.location.reload()}>Reload</button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}
