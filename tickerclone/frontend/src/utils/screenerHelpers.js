// frontend/src/utils/screenerHelpers.js

/**
 * Convert active filters array to API-ready payload
 */
export function buildScreenerPayload(filters, sortBy = 'market_cap', sortDir = 'desc', page = 1, perPage = 50) {
    const activeFilters = filters.filter(f => {
        if (f.type === 'range') return f.min !== null || f.max !== null;
        if (f.type === 'select' || f.type === 'multiselect') return f.values?.length > 0;
        if (f.type === 'boolean') return f.value !== null;
        return false;
    });

    return {
        filters: activeFilters,
        sort_by: sortBy,
        sort_dir: sortDir,
        page,
        per_page: perPage,
    };
}

/**
 * Build human-readable filter summary string
 */
export function summarizeFilters(filters, filterDefs) {
    const defMap = Object.fromEntries(filterDefs.map(d => [d.id, d]));
    return filters
        .filter(f => {
            if (f.type === 'range') return f.min !== null || f.max !== null;
            if (f.type === 'select' || f.type === 'multiselect') return f.values?.length > 0;
            return false;
        })
        .map(f => {
            const def = defMap[f.id];
            const label = def?.label || f.id;
            if (f.type === 'range') {
                const unit = def?.unit || '';
                const parts = [];
                if (f.min !== null) parts.push(`≥ ${f.min}${unit}`);
                if (f.max !== null) parts.push(`≤ ${f.max}${unit}`);
                return `${label}: ${parts.join(' & ')}`;
            }
            if (f.type === 'select' || f.type === 'multiselect') {
                return `${label}: ${f.values.join(', ')}`;
            }
            return label;
        })
        .join(' · ');
}

/**
 * Default column visibility for screener table
 */
export const DEFAULT_COLUMNS = [
    'name', 'cmp', 'change_pct', 'market_cap', 'pe', 'roce', 'roe', 'revenue_growth', 'pat_growth',
];

/**
 * All available columns with labels
 */
export const ALL_COLUMNS = [
    { key: 'name', label: 'Company' },
    { key: 'cmp', label: 'CMP' },
    { key: 'change_pct', label: 'Chg %' },
    { key: 'market_cap', label: 'Mkt Cap' },
    { key: 'pe', label: 'P/E' },
    { key: 'pb', label: 'P/B' },
    { key: 'roce', label: 'ROCE %' },
    { key: 'roe', label: 'ROE %' },
    { key: 'dividend_yield', label: 'Div Yield' },
    { key: 'revenue_growth', label: 'Rev Growth' },
    { key: 'pat_growth', label: 'PAT Growth' },
];

/**
 * Generates mock historical NAV data for mutual fund charts
 */
export function generateFundHistory(currentNav, days = 500) {
    let nav = currentNav * 0.5; // start lower
    const history = [];
    const now = new Date();
    
    for (let i = days; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        // Skip weekends
        if (d.getDay() === 0 || d.getDay() === 6) continue;
        
        const dt = d.toISOString().split('T')[0];
        // General upward trend with some noise
        nav = nav + (nav * ((Math.random() * 0.008) - 0.003)); 
        
        history.push({ date: dt, nav: Number(nav.toFixed(2)) });
    }
    
    // Force the last point to be the current NAV exactly
    history[history.length - 1].nav = currentNav;
    return history;
}
