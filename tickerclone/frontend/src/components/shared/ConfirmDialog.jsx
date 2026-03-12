// frontend/src/components/shared/ConfirmDialog.jsx
import Modal from './Modal.jsx';
import Button from './Button.jsx';
import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({
    open,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    danger = false,
    loading = false
}) {
    return (
        <Modal open={open} onClose={onClose} title={title} size="sm">
            <div className="flex flex-col items-center text-center pb-6">
                <div className={`p-3 rounded-full mb-4 ${danger ? 'bg-loss-red/10 text-loss-red' : 'bg-accent-blue/10 text-accent-blue'}`}>
                    <AlertTriangle size={24} />
                </div>
                <p className="text-sm text-text-secondary">{message}</p>
            </div>
            <div className="flex gap-3 justify-end mt-2 pt-4 border-t border-border-color">
                <Button variant="ghost" onClick={onClose} disabled={loading}>
                    {cancelText}
                </Button>
                <Button 
                    variant={danger ? 'danger' : 'primary'} 
                    onClick={onConfirm} 
                    loading={loading}
                >
                    {confirmText}
                </Button>
            </div>
        </Modal>
    );
}
