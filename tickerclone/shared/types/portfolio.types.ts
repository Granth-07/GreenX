// shared/types/portfolio.types.ts

export interface Holding {
    id: string;
    symbol: string;
    name: string;
    exchange: 'NSE' | 'BSE';
    quantity: number;
    avg_price: number;
    buy_date: string;
    cmp: number;
    current_value: number;
    invested_value: number;
    pnl: number;
    pnl_pct: number;
    sector: string;
    weight_pct: number;
}

export interface PortfolioSummary {
    total_invested: number;
    total_current: number;
    total_pnl: number;
    total_pnl_pct: number;
    day_pnl: number;
    day_pnl_pct: number;
    holdings_count: number;
    sectors_count: number;
}

export interface PortfolioScore {
    total: number;          // 0–100
    dimensions: ScoreDimension[];
    last_updated: string;
}

export interface ScoreDimension {
    name: string;
    score: number;
    max_score: number;
    description: string;
}

export interface RedFlag {
    id: string;
    severity: 'high' | 'medium' | 'low';
    category: string;
    title: string;
    description: string;
    affected_symbols?: string[];
}

export interface AllocationBreakdown {
    by_sector: AllocationItem[];
    by_market_cap: AllocationItem[];
    by_stock: AllocationItem[];
}

export interface AllocationItem {
    label: string;
    value: number;
    pct: number;
    color?: string;
}
