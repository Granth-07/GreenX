// frontend/src/components/shared/SearchBar.jsx
import { Search, X } from 'lucide-react';
import { clsx } from 'clsx';
import { useState, useRef, useEffect } from 'react';

export default function SearchBar({
    value,
    onChange,
    onFocus,
    onBlur,
    placeholder = 'Search stocks, MFs...',
    className = ''
}) {
    const inputRef = useRef(null);
    const [isFocused, setIsFocused] = useState(false);

    const handleClear = () => {
        onChange('');
        inputRef.current?.focus();
    };

    return (
        <div className={clsx(
            'flex items-center bg-bg-surface border rounded-lg px-3 py-2 transition-colors duration-200',
            isFocused ? 'border-accent-blue shadow-[0_0_0_1px_rgba(59,130,246,0.3)]' : 'border-border-color',
            className
        )}>
            <Search size={16} className={isFocused ? 'text-accent-blue' : 'text-text-muted'} />
            <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={(e) => {
                    setIsFocused(true);
                    onFocus?.(e);
                }}
                onBlur={(e) => {
                    setIsFocused(false);
                    onBlur?.(e);
                }}
                placeholder={placeholder}
                className="flex-1 bg-transparent text-sm text-text-primary px-3 focus:outline-none w-full"
            />
            {value && (
                <button
                    onClick={handleClear}
                    className="text-text-muted hover:text-text-primary focus:outline-none p-1 rounded-md"
                    type="button"
                >
                    <X size={14} />
                </button>
            )}
        </div>
    );
}
