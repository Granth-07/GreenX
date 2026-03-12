// frontend/src/components/shared/ErrorState.jsx
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorState({ message = 'Something went wrong', onRetry }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-loss-red/10 flex items-center justify-center mb-4">
                <AlertCircle size={32} className="text-loss-red" />
            </div>
            <h3 className="text-text-primary font-semibold text-base mb-1">Error</h3>
            <p className="text-text-muted text-sm max-w-xs mb-4">{message}</p>
            {onRetry && (
                <button onClick={onRetry} className="btn-secondary flex items-center gap-2">
                    <RefreshCw size={14} /> Retry
                </button>
            )}
        </div>
    );
}
