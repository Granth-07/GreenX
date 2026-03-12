// frontend/src/components/shared/PriceTag.jsx

export default function PriceTag({ value, className = '' }) {
    if (value === null || value === undefined) return <span className="font-price text-text-muted">—</span>;
    return (
        <span className={`font-price text-text-primary ${className}`}>
            ₹{Number(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
    );
}
