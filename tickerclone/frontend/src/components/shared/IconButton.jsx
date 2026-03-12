// frontend/src/components/shared/IconButton.jsx
import { clsx } from 'clsx';

export default function IconButton({ icon, onClick, disabled = false, className = '', title }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            title={title}
            className={clsx(
                'btn-icon',
                disabled && 'opacity-50 cursor-not-allowed hover:bg-transparent hover:text-text-secondary',
                className
            )}
        >
            {icon}
        </button>
    );
}
