// frontend/src/components/screener/ExportButton.jsx
import { Download } from 'lucide-react';
import Button from '../shared/Button.jsx';
import { ALL_COLUMNS } from '../../utils/screenerHelpers.js';

export default function ExportButton({ data, visibleColumns, filename = 'screener_results.csv' }) {
    const handleExport = () => {
        if (!data || data.length === 0) return;

        // Header row
        const cols = ALL_COLUMNS.filter(c => visibleColumns.includes(c.key));
        const header = cols.map(c => c.label).join(',');

        // Data rows
        const rows = data.map(stock => {
            return cols.map(c => {
                let val = stock[c.key];
                if (val === null || val === undefined) return '';
                if (typeof val === 'string' && val.includes(',')) return `"${val}"`;
                return val;
            }).join(',');
        });

        const csvContent = [header, ...rows].join('\n');
        
        // Trigger download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <Button 
            variant="ghost" 
            className="h-9 px-3 gap-2 border border-border-color" 
            onClick={handleExport}
            disabled={!data || data.length === 0}
        >
            <Download size={16} />
            <span className="hidden sm:inline font-semibold">Export</span>
        </Button>
    );
}
