// frontend/src/components/shared/EmptyState.jsx
import { InboxIcon } from 'lucide-react';

export default function EmptyState({ title = 'No data', description, action }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-bg-elevated flex items-center justify-center mb-4">
                <InboxIcon size={32} className="text-text-muted" />
            </div>
            <h3 className="text-text-primary font-semibold text-base mb-1">{title}</h3>
            {description && <p className="text-text-muted text-sm max-w-xs">{description}</p>}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}
