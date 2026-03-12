// frontend/src/pages/MFScreener.jsx
export default function MFScreener() {
    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold text-text-primary">Mutual Fund Screener</h1>
            <div className="card">
                <p className="text-text-muted text-sm">🔍 MF Screener — 5,000+ funds with category, AMC, NAV, returns, and expense ratio filters.</p>
                <p className="text-text-muted text-sm mt-2">Agent 1 implements: <code className="text-accent-teal">FilterPanel → useMFScreenerStore → mfService.runScreener</code></p>
            </div>
        </div>
    );
}
