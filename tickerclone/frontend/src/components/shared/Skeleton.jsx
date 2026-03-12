// frontend/src/components/shared/Skeleton.jsx

export function Skeleton({ className = '' }) {
    return <div className={`skeleton ${className}`} />;
}

export function TableSkeleton({ rows = 10, cols = 7 }) {
    return (
        <tbody>
            {Array(rows).fill(0).map((_, i) => (
                <tr key={i}>
                    {Array(cols).fill(0).map((_, j) => (
                        <td key={j} className="px-3 py-3">
                            <div className="skeleton h-4 rounded" style={{ width: j === 0 ? '80%' : '60%' }} />
                        </td>
                    ))}
                </tr>
            ))}
        </tbody>
    );
}

export function CardSkeleton({ lines = 3 }) {
    return (
        <div className="card space-y-3">
            <div className="skeleton h-4 rounded w-2/3" />
            {Array(lines).fill(0).map((_, i) => (
                <div key={i} className="skeleton h-3 rounded" style={{ width: `${75 - i * 10}%` }} />
            ))}
        </div>
    );
}

export default Skeleton;
