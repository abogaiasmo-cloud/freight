import { useForm } from '@inertiajs/react';
import { useEffect, useRef } from 'react';

interface Options {
    debounce?: number;
    preserveState?: boolean;
}

interface Filters {
    search?: string;
    page?: number;
    sort?: string;
    direction?: 'asc' | 'desc';
}

export function useServerTable(
    endpoint: string,
    initialFilters: Filters = {},
    options: Options = {}
) {
    const {
        debounce = 400,
        preserveState = true,
    } = options;

    const isInitialMount = useRef(true);
    const prevFilters = useRef<Filters>(initialFilters);

    const { data, setData, get } = useForm<Filters>({
        search: initialFilters.search ?? '',
        page: initialFilters.page ?? 1,
        sort: initialFilters.sort,
        direction: initialFilters.direction ?? 'asc',
    });

    /* ========================
       Auto Search (Debounced)
    ======================== */
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            prevFilters.current = data;
            return;
        }

        if (data.search === prevFilters.current.search) return;

        const timeout = setTimeout(() => {
            prevFilters.current = data;

            // استخدام as any كحل سريع
            get(endpoint, {
                data: {
                    ...data,
                    page: 1,
                },
                preserveState,
                replace: true,
            } as any);

        }, debounce);

        return () => clearTimeout(timeout);
    }, [data.search]);

    /* ========================
       Public API
    ======================== */
    return {
        filters: data,

        setSearch(value: string) {
            setData('search', value);
        },

        goToPage(page: number) {
            setData('page', page);

            get(endpoint, {
                data: { ...data, page },
                preserveState,
                replace: true,
            } as any);
        },

        sortBy(column: string) {
            const direction =
                data.sort === column && data.direction === 'asc'
                    ? 'desc'
                    : 'asc';

            setData({
                ...data,
                sort: column,
                direction,
                page: 1,
            });

            get(endpoint, {
                data: {
                    ...data,
                    sort: column,
                    direction,
                    page: 1,
                },
                preserveState,
                replace: true,
            } as any);
        },

        clearSearch() {
            setData('search', '');
        },
    };
}