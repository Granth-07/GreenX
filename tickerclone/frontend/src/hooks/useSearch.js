// frontend/src/hooks/useSearch.js
import { useState, useCallback, useRef } from 'react';
import { searchService } from '../services/searchService.js';

export function useSearch() {
    const [results, setResults] = useState({ stocks: [], mf: [] });
    const [isLoading, setIsLoading] = useState(false);
    const debounceRef = useRef(null);

    const search = useCallback((query) => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        if (!query || query.length < 2) {
            setResults({ stocks: [], mf: [] });
            return;
        }
        debounceRef.current = setTimeout(async () => {
            setIsLoading(true);
            try {
                const data = await searchService.search(query);
                setResults(data);
            } catch {
                setResults({ stocks: [], mf: [] });
            } finally {
                setIsLoading(false);
            }
        }, 300);
    }, []);

    const clear = useCallback(() => setResults({ stocks: [], mf: [] }), []);

    return { results, isLoading, search, clear };
}
