// shared/types/stock.types.ts

export interface Stock {
  symbol: string;
  name: string;
  exchange: 'NSE' | 'BSE';
  sector: string;
  industry: string;
  cmp: number;
  change: number;
  changePct: number;
  marketCap: number;
  high52w: number;
  low52w: number;
  volume: number;
  avgVolume: number;
  isin: string;
}

export interface StockDetail extends Stock {
  about: string;
  founded: number;
  headquarters: string;
  employees: number;
  website: string;
  badges: string[];
}

export interface StockFinancials {
  symbol: string;
  period: 'annual' | 'quarterly';
  type: 'income' | 'balance' | 'cashflow';
  rows: FinancialRow[];
  years: string[];
}

export interface FinancialRow {
  label: string;
  values: number[];
  unit: string;
}

export interface StockRatios {
  symbol: string;
  pe: number;
  pb: number;
  ev_ebitda: number;
  roce: number;
  roe: number;
  de_ratio: number;
  dividend_yield: number;
  eps: number;
  pat_margin: number;
  current_ratio: number;
  interest_coverage: number;
  asset_turnover: number;
}

export interface StockPeer {
  symbol: string;
  name: string;
  cmp: number;
  change_pct: number;
  market_cap: number;
  pe: number;
  pb: number;
  roce: number;
  roe: number;
}

export interface ShareholdingPattern {
  quarter: string;
  promoter: number;
  fii: number;
  dii: number;
  public: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  url: string;
  published_at: string;
  summary: string;
}
