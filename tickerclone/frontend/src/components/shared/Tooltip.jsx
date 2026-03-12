// frontend/src/components/shared/Tooltip.jsx
import { useState } from 'react';

export default function Tooltip({ children, content, position = 'top' }) {
    const [visible, setVisible] = useState(false);

    const posClass = {
        top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
        bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
        left: 'right-full top-1/2 -translate-y-1/2 mr-2',
        right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    }[position];

    return (
        <div
            className="relative inline-flex"
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
        >
            {children}
            {visible && content && (
                <div
                    className={`absolute z-50 whitespace-nowrap bg-bg-elevated border border-border-color text-text-secondary text-xs rounded-lg px-2.5 py-1.5 shadow-xl pointer-events-none ${posClass}`}
                >
                    {content}
                </div>
            )}
        </div>
    );
}
