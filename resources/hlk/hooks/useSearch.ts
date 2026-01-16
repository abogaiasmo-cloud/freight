import { useForm } from '@inertiajs/react';
import { useEffect, useRef } from 'react';

interface Options {
    debounce?: number;
    preserveState?: boolean;
}

export function useSearch(
    endpoint: string,
    initialSearch = '',
    options: Options = {}
) {
    const {
        debounce = 400,
        preserveState = true,
    } = options;

    const isInitialMount = useRef(true);
    const prevSearchRef = useRef(initialSearch);

    const { data, setData, get } = useForm<{ search: string }>({
        search: initialSearch,
    });

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            prevSearchRef.current = data.search;
            return;
        }

        if (data.search === prevSearchRef.current) return;

        prevSearchRef.current = data.search;

        const timeout = setTimeout(() => {
            get(endpoint, {
                preserveState,
                replace: true,
                data: data.search ? { search: data.search } : {},
            });
        }, debounce);

        return () => clearTimeout(timeout);
    }, [data.search]);

    const submit = () => {
        if (data.search === prevSearchRef.current) return;

        prevSearchRef.current = data.search;

        get(endpoint, {
            preserveState,
            replace: true,
            data: data.search ? { search: data.search } : {},
        });
    };

    const clear = () => {
        setData('search', '');
    };

    return {
        search: data.search,
        setSearch: (value: string) => setData('search', value),
        submit,
        clear,
    };
}
