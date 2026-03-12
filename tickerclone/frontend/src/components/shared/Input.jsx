// frontend/src/components/shared/Input.jsx
import { clsx } from 'clsx';

export default function Input({
    label,
    error,
    className = '',
    id,
    ...props
}) {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
        <div className="w-full">
            {label && (
                <label htmlFor={inputId} className="block text-xs text-text-secondary mb-1 font-medium">
                    {label}
                </label>
            )}
            <input
                id={inputId}
                className={clsx('input', error && 'border-loss-red focus:border-loss-red', className)}
                {...props}
            />
            {error && <p className="mt-1 text-xs text-loss-red">{error}</p>}
        </div>
    );
}
