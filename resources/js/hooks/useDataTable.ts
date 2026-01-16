// hooks/useDataTable.ts
import { useForm } from '@inertiajs/react';
import { useState, useCallback } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { UseTableOptions } from '@/types/table';

export function useDataTable({
    endpoint,
    initialFilters = {},
    debounce = 400,
    preserveState = true
}: UseTableOptions) {
    const [isSearching, setIsSearching] = useState(false);
    
    const { data, setData, get } = useForm({
        search: initialFilters.search ?? '',
        page: initialFilters.page ?? 1,
        sort: initialFilters.sort,
        direction: initialFilters.direction ?? 'asc',
        ...initialFilters
    });

    const performSearch = useCallback((searchValue: string, page: number = 1) => {
        setIsSearching(true);
        
        const params = {
            ...data,
            search: searchValue,
            page: page
        };
        
        const queryString = new URLSearchParams(
            Object.entries(params)
                .filter(([_, value]) => value !== undefined && value !== '')
                .reduce((acc, [key, value]) => ({ ...acc, [key]: String(value) }), {})
        ).toString();
        
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        
        get(url, {
            preserveState,
            preserveScroll: true,
            replace: true,
            onFinish: () => setIsSearching(false),
        });
    }, [data, endpoint, get, preserveState]);

    const debouncedSearch = useDebouncedCallback((searchValue: string) => {
        performSearch(searchValue, 1);
    }, debounce);

    const handleSearchChange = useCallback((value: string) => {
        setData('search', value);
        if (value !== data.search) {
            debouncedSearch(value);
        }
    }, [setData, data.search, debouncedSearch]);

    const handleClearSearch = useCallback(() => {
        setData('search', '');
        performSearch('', 1);
    }, [setData, performSearch]);

    const handlePageChange = useCallback((page: number) => {
        performSearch(data.search, page);
    }, [performSearch, data.search]);

    const handleSort = useCallback((column: string) => {
        const direction = data.sort === column && data.direction === 'asc' ? 'desc' : 'asc';
        setData({
            ...data,
            sort: column,
            direction,
            page: 1
        });
        performSearch(data.search, 1);
    }, [data, setData, performSearch]);

    return {
        filters: data,
        isSearching,
        setSearch: handleSearchChange,
        clearSearch: handleClearSearch,
        goToPage: handlePageChange,
        sortBy: handleSort,
        performSearch
    };
}