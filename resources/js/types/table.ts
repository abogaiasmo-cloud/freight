// types/table.ts
import { ReactNode } from 'react';

export interface TableColumn<T> {
    key: keyof T | string;
    header: string;
    cell?: (item: T) => ReactNode;
    className?: string;
    sortable?: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
    from: number;
    to: number;
    total: number;
    current_page: number;
    last_page: number;
}

export interface TableProps<T> {
    data: PaginatedResponse<T>;
    columns: TableColumn<T>[];
    searchPlaceholder?: string;
    title: string;
    description?: string;
    createRoute?: string;
    createButtonText?: string;
    filters?: Record<string, any>;
    onSearch?: (search: string) => void;
    onPageChange?: (url: string) => void;
    onSort?: (column: string, direction: 'asc' | 'desc') => void;
    actions?: (item: T) => ReactNode;
    customStats?: Array<{
        title: string;
        value: string | number;
        description?: string;
        icon?: ReactNode;
    }>;
}

export interface UseTableOptions {
    endpoint: string;
    initialFilters?: Record<string, any>;
    debounce?: number;
    preserveState?: boolean;
}