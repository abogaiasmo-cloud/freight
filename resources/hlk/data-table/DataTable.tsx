// components/data-table/DataTable.tsx - النسخة المعدلة
import React, { useState, useRef, useCallback } from 'react';
import { useForm, Link } from '@inertiajs/react';
import { useDebouncedCallback } from 'use-debounce';
import { TableProps } from '@/types/table';
import SearchBar from './SearchBar';
import Pagination from './Pagination';
import StatsCards from './StatsCards';
import EmptyState from './EmptyState';

// نوع البيانات الجديد
interface LaravelPaginatedResponse<T> {
    data: T[];
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
    meta: {
        current_page: number;
        from: number;
        to: number;
        total: number;
        last_page: number;
        per_page: number;
    };
}

export function DataTable<T extends { id: number | string }>({
    data,
    columns,
    title,
    description,
    createRoute,
    createButtonText = 'Add New',
    filters = {},
    onSearch,
    onPageChange,
    onSort,
    actions,
    customStats,
    searchPlaceholder = 'Search...'
}: TableProps<T>) {
    // ⬇️ التحويل إلى النوع الجديد
    const paginatedData = data as unknown as LaravelPaginatedResponse<T>;
    
    const [isSearching, setIsSearching] = useState(false);
    const [searchKey, setSearchKey] = useState(0);
    const searchInputRef = useRef<HTMLInputElement>(null);
    
    const { data: formData, setData, get } = useForm<{ search: string }>({
        search: filters.search ?? '',
    });

    const performSearch = useCallback((searchValue: string, page: number = 1) => {
        setIsSearching(true);
        
        const currentSelection = {
            start: searchInputRef.current?.selectionStart || 0,
            end: searchInputRef.current?.selectionEnd || 0
        };
        
        const params: Record<string, string> = {};
        if (searchValue.trim()) {
            params.search = searchValue.trim();
        }
        if (page > 1) {
            params.page = page.toString();
        }
        
        // إضافة الفلاتر الإضافية
        Object.entries(filters).forEach(([key, value]) => {
            if (key !== 'search' && value !== undefined && value !== '') {
                params[key] = String(value);
            }
        });
        
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname;
        
        get(url, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            onFinish: () => {
                setIsSearching(false);
                setSearchKey(prev => prev + 1);
                
                setTimeout(() => {
                    if (searchInputRef.current) {
                        searchInputRef.current.focus();
                        const newLength = searchInputRef.current.value.length;
                        const start = Math.min(currentSelection.start, newLength);
                        const end = Math.min(currentSelection.end, newLength);
                        searchInputRef.current.setSelectionRange(start, end);
                    }
                }, 50);
                
                if (onSearch) onSearch(searchValue);
            },
        });
    }, [get, filters, onSearch]);

    const debouncedSearch = useDebouncedCallback((searchValue: string) => {
        performSearch(searchValue, 1);
    }, 400);

    const handleSearchChange = useCallback((value: string) => {
        setData('search', value);
        if (value !== formData.search) {
            debouncedSearch(value);
        }
    }, [setData, formData.search, debouncedSearch]);

    const handleClearSearch = useCallback(() => {
        setData('search', '');
        performSearch('', 1);
    }, [setData, performSearch]);

    const handleManualSearch = useCallback(() => {
        performSearch(formData.search, 1);
    }, [performSearch, formData.search]);

    const handlePageChange = useCallback((url: string) => {
        setIsSearching(true);
        get(url, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            onFinish: () => {
                setIsSearching(false);
                setSearchKey(prev => prev + 1);
                setTimeout(() => {
                    searchInputRef.current?.focus();
                }, 50);
                
                if (onPageChange) onPageChange(url);
            },
        });
    }, [get, onPageChange]);

    const handleSort = useCallback((column: string) => {
        if (!onSort) return;
        
        const currentDirection = filters.direction || 'asc';
        const newDirection = filters.sort === column && currentDirection === 'asc' ? 'desc' : 'asc';
        onSort(column, newDirection);
    }, [filters, onSort]);

    return (
        <div>
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                    {description && (
                        <p className="mt-1 text-sm text-gray-600">{description}</p>
                    )}
                </div>

                {createRoute && (
                    <Link
                        href={createRoute}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        {createButtonText}
                    </Link>
                )}
            </div>

            {/* Search Bar */}
            <div className="mb-6">
                <SearchBar
                    value={formData.search}
                    onChange={handleSearchChange}
                    onSearch={handleManualSearch}
                    onClear={handleClearSearch}
                    isLoading={isSearching}
                    inputRef={searchInputRef}
                    searchKey={searchKey.toString()}
                    placeholder={searchPlaceholder}
                />
            </div>

            {/* Stats Cards */}
            <div className="mb-6">
                <StatsCards
                    data={paginatedData}
                    search={formData.search}
                    isSearching={isSearching}
                    customStats={customStats}
                />
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-lg bg-white shadow-lg">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="border-b bg-gray-50">
                            <tr>
                                {columns.map((column) => (
                                    <th
                                        key={String(column.key)}
                                        className={`p-4 text-left text-sm font-medium text-gray-700 ${column.className || ''}`}
                                    >
                                        <div className="flex items-center gap-1">
                                            {column.header}
                                            {column.sortable && (
                                                <button
                                                    onClick={() => handleSort(String(column.key))}
                                                    className="text-gray-400 hover:text-gray-600"
                                                >
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                                                    </svg>
                                                </button>
                                            )}
                                        </div>
                                    </th>
                                ))}
                                {actions && <th className="p-4 text-left text-sm font-medium text-gray-700">Actions</th>}
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {paginatedData.data.length === 0 ? (
                                <EmptyState 
                                    searchQuery={formData.search}
                                    message={formData.search ? `No results found for "${formData.search}"` : 'No data available'}
                                    description="Try a different search or add new data"
                                />
                            ) : (
                                paginatedData.data.map((item: T) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                        {columns.map((column) => (
                                            <td key={String(column.key)} className="p-4">
                                                {column.cell 
                                                    ? column.cell(item)
                                                    : String(item[column.key as keyof T] || '-')
                                                }
                                            </td>
                                        ))}
                                        {actions && (
                                            <td className="p-4">
                                                <div className="flex items-center gap-2">
                                                    {actions(item)}
                                                </div>
                                            </td>
                                        )}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            {paginatedData.data.length > 0 && paginatedData.links && paginatedData.links.length > 1 && (
                <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <div className="text-sm text-gray-600">
                        <span>
                            Showing <span className="font-medium">{paginatedData.meta.from}</span> to{' '}
                            <span className="font-medium">{paginatedData.meta.to}</span> of{' '}
                            <span className="font-medium">{paginatedData.meta.total}</span> records
                        </span>
                    </div>

                    <Pagination
                        links={paginatedData.links}
                        currentSearch={formData.search}
                        onPageChange={handlePageChange}
                        isLoading={isSearching}
                    />
                </div>
            )}
        </div>
    );
}