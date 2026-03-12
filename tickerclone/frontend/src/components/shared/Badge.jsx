// frontend/src/components/shared/Badge.jsx
import { clsx } from 'clsx';

const colorMap = {
    blue: 'badge-blue',
    teal: 'badge-teal',
    green: 'badge-green',
    red: 'badge-red',
    amber: 'badge-amber',
    gray: 'badge-gray',
};

export default function Badge({ children, color = 'blue', className = '' }) {
    return (
        <span className={clsx(colorMap[color] || 'badge-gray', className)}>
            {children}
        </span>
    );
}
