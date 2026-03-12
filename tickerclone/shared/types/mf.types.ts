// shared/types/mf.types.ts

export interface MutualFund {
    id: string;
    name: string;
    amc: string;
    category: string;
    sub_category: string;
    nav: number;
    aum: number;
    expense_ratio: number;
    risk_rating: 'Low' | 'Moderate' | 'Moderately High' | 'High' | 'Very High';
    rating: number; // 1–5 stars
}

export interface MFDetail extends MutualFund {
    inception_date: string;
    benchmark: string;
    exit_load: string;
    min_sip: number;
    min_lumpsum: number;
    fund_manager: FundManager;
    sebi_category: string;
}

export interface FundManager {
    name: string;
    experience_years: number;
    managing_since: string;
    other_funds: string[];
}

export interface MFHolding {
    rank: number;
    symbol: string;
    name: string;
    sector: string;
    weight_pct: number;
    change_pct: number;
}

export interface MFReturns {
    fund_id: string;
    periods: ReturnsRow[];
}

export interface ReturnsRow {
    period: string; // '1M' | '3M' | '6M' | '1Y' | '3Y' | '5Y' | '10Y'
    fund: number;
    benchmark: number;
    category_avg: number;
}

export interface NAVPoint {
    date: string;
    nav: number;
}

export interface SIPCalculatorResult {
    monthly_sip: number;
    tenure_years: number;
    expected_return_pct: number;
    total_invested: number;
    total_value: number;
    wealth_gained: number;
}
