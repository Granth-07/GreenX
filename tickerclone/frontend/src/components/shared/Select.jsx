// frontend/src/components/shared/Select.jsx
import { clsx } from 'clsx';

export default function Select({ label, options = [], className = '', id, error, ...props }) {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
        <div className="w-full">
            {label && (
                <label htmlFor={selectId} className="block text-xs text-text-secondary mb-1 font-medium">
                    {label}
                </label>
            )}
            <select
                id={selectId}
                className={clsx(
                    'input appearance-none cursor-pointer',
                    error && 'border-loss-red',
                    className
                )}
                {...props}
            >
                {options.map(opt => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && <p className="mt-1 text-xs text-loss-red">{error}</p>}
        </div>
    );
}
