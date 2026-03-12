// shared/types/market.types.ts

export interface MarketIndex {
    name: string;
    symbol: string;
    value: number;
    change: number;
    change_pct: number;
    high: number;
    low: number;
    sparkline: number[];
}

export interface MMIData {
    score: number;
    zone: 'Extreme Fear' | 'Fear' | 'Greed' | 'Extreme Greed';
    description: string;
    history: MMIPoint[];
}

export interface MMIPoint {
    date: string;
    score: number;
    zone: string;
}

export interface StockMover {
    symbol: string;
    name: string;
    cmp: number;
    change: number;
    change_pct: number;
    volume: number;
    market_cap: number;
}

export interface SectorPerformance {
    name: string;
    change_pct: number;
    stocks_up: number;
    stocks_down: number;
    advance_decline_ratio: number;
}

export interface FIIDIIData {
    date: string;
    fii_buy: number;
    fii_sell: number;
    fii_net: number;
    dii_buy: number;
    dii_sell: number;
    dii_net: number;
}

export interface FiftyTwoWeekRecord {
    symbol: string;
    name: string;
    cmp: number;
    high_or_low: 'high' | 'low';
    value_52w: number;
    change_pct: number;
    exchange: 'NSE' | 'BSE';
}

export interface MarketStatus {
    is_open: boolean;
    session: 'pre' | 'regular' | 'post' | 'closed';
    next_open: string;
    exchange: 'NSE' | 'BSE';
}
