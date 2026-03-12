// frontend/src/components/screener/SaveScreenModal.jsx
import { useState } from 'react';
import Modal from '../shared/Modal.jsx';
import Input from '../shared/Input.jsx';
import Button from '../shared/Button.jsx';
import { useScreenerStore } from '../../store/screenerStore.js';

export default function SaveScreenModal({ open, onClose }) {
    const [name, setName] = useState('');
    const [desc, setDesc] = useState('');
    const [loading, setLoading] = useState(false);
    const { filters, sortBy, sortDir } = useScreenerStore();

    const handleSave = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        
        setLoading(true);
        // Simulate API call
        await new Promise(r => setTimeout(r, 800));
        
        console.log('Saved screen:', { name, description: desc, filters, sortBy, sortDir });
        setLoading(false);
        setName('');
        setDesc('');
        onClose();
    };

    return (
        <Modal open={open} onClose={onClose} title="Save Current Screen" size="sm">
            <form onSubmit={handleSave} className="space-y-4 pb-2">
                <Input
                    label="Screen Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Undervalued Tech Growth"
                    required
                    autoFocus
                />
                
                <div className="w-full">
                    <label className="block text-xs text-text-secondary mb-1 font-medium">Description (Optional)</label>
                    <textarea
                        value={desc}
                        onChange={(e) => setDesc(e.target.value)}
                        className="w-full bg-bg-elevated border border-border-color rounded-md px-3 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-blue transition-colors min-h-[80px] resize-none"
                        placeholder="Briefly describe what this screen finds..."
                    />
                </div>
                
                <div className="bg-bg-surface p-3 rounded border border-border-color">
                    <p className="text-xs text-text-secondary">Saving <strong className="text-text-primary">{filters.length}</strong> active filters and current sort order.</p>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-border-color">
                    <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
                    <Button type="submit" loading={loading} disabled={!name.trim() || filters.length === 0}>Save Screen</Button>
                </div>
            </form>
        </Modal>
    );
}
