// shared/types/screener.types.ts

export type FilterType = 'range' | 'select' | 'multiselect' | 'boolean';

export interface FilterDefinition {
    id: string;
    label: string;
    category: string;
    type: FilterType;
    unit?: string;
    min?: number;
    max?: number;
    options?: string[];
    description?: string;
}

export interface RangeFilter {
    id: string;
    type: 'range';
    min: number | null;
    max: number | null;
}

export interface SelectFilter {
    id: string;
    type: 'select' | 'multiselect';
    values: string[];
}

export interface BooleanFilter {
    id: string;
    type: 'boolean';
    value: boolean;
}

export type ActiveFilter = RangeFilter | SelectFilter | BooleanFilter;

export interface ScreenerRunRequest {
    filters: ActiveFilter[];
    sort_by: string;
    sort_dir: 'asc' | 'desc';
    page: number;
    per_page: number;
}

export interface ScreenerResultRow {
    symbol: string;
    name: string;
    sector: string;
    cmp: number;
    change_pct: number;
    market_cap: number;
    pe: number;
    pb: number;
    roce: number;
    roe: number;
    dividend_yield: number;
    revenue_growth: number;
    pat_growth: number;
}

export interface SavedScreen {
    id: string;
    name: string;
    description?: string;
    filters: ActiveFilter[];
    result_count: number;
    created_at: string;
    updated_at: string;
}

export type ColumnKey = keyof ScreenerResultRow;
