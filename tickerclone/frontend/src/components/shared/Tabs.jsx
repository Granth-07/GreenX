// frontend/src/components/shared/Tabs.jsx
import { clsx } from 'clsx';

export default function Tabs({ tabs = [], active, onChange, className = '' }) {
    return (
        <div className={clsx('flex border-b border-border-color', className)}>
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    onClick={() => onChange(tab.id)}
                    className={clsx(
                        'px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors duration-150',
                        active === tab.id
                            ? 'border-accent-blue text-accent-blue'
                            : 'border-transparent text-text-secondary hover:text-text-primary hover:border-border-color'
                    )}
                >
                    {tab.label}
                    {tab.count !== undefined && (
                        <span className={clsx(
                            'ml-1.5 text-xs px-1.5 py-0.5 rounded-full',
                            active === tab.id ? 'bg-accent-blue/20 text-accent-blue' : 'bg-bg-elevated text-text-muted'
                        )}>
                            {tab.count}
                        </span>
                    )}
                </button>
            ))}
        </div>
    );
}
