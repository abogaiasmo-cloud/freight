import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Line, PaginatedResponse } from '@/types/models';
import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { Link, useForm } from '@inertiajs/react';
import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { useDebouncedCallback } from 'use-debounce';

/* ========================
   Page Props
======================== */
interface PageProps extends InertiaPageProps {
    lines: PaginatedResponse<Line>;
    filters: {
        search?: string;
    };
}

/* ========================
   SearchBar Component
======================== */
function SearchBar({ 
    value, 
    onChange, 
    onSearch, 
    onClear,
    isLoading = false,
    inputRef,
    searchKey
}: { 
    value: string;
    onChange: (value: string) => void;
    onSearch: () => void;
    onClear: () => void;
    isLoading?: boolean;
    inputRef: React.RefObject<HTMLInputElement>;
    searchKey: string;
}) {
    return (
        <div className="relative max-w-md">
            <div className="flex gap-2">
                <div className="flex-1 relative">
                    <input
                        key={`search-input-${searchKey}`}
                        ref={inputRef}
                        type="text"
                        placeholder="Search by name, email, or phone..."
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        className="w-full rounded-lg border px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                onSearch();
                            }
                        }}
                        disabled={isLoading}
                    />
                    
                    {/* Clear button */}
                    {value && !isLoading && (
                        <button
                            onClick={onClear}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                            title="Clear search"
                            type="button"
                        >
                            ✕
                        </button>
                    )}
                    
                    {/* Loading indicator */}
                    {isLoading && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"></div>
                        </div>
                    )}
                </div>
                
                <button
                    onClick={onSearch}
                    disabled={isLoading}
                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 min-w-[85px] justify-center"
                    type="button"
                >
                    {isLoading ? (
                        <>
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                            <span>Searching...</span>
                        </>
                    ) : (
                        'Search'
                    )}
                </button>
            </div>
        </div>
    );
}

/* ========================
   StatsCard Component
======================== */
function StatsCard({ title, value, description, icon }: {
    title: string;
    value: string | number;
    description?: string;
    icon?: React.ReactNode;
}) {
    return (
        <div className="rounded-lg bg-white p-4 shadow transition-shadow hover:shadow-md">
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="text-sm font-medium text-gray-500">{title}</h3>
                    <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
                    {description && (
                        <p className="mt-1 text-sm text-gray-500">{description}</p>
                    )}
                </div>
                {icon && (
                    <div className="text-gray-400">
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
}

/* ========================
   LineTableRow Component
======================== */
function LineTableRow({ line, onDelete }: {
    line: Line;
    onDelete: (id: number) => void;
}) {
    const formatDate = useCallback((dateString?: string) => {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }, []);

    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="p-4">
                <span className="font-mono text-sm text-gray-500">#{line.id}</span>
            </td>
            <td className="p-4">
                <div className="font-medium text-gray-900">{line.line_name_en}</div>
            </td>
            <td className="p-4">
                <div className={`font-medium ${line.line_name_ar ? 'text-gray-900' : 'text-gray-400'}`}>
                    {line.line_name_ar || 'Not set'}
                </div>
            </td>
            <td className="p-4">
                <div className="space-y-1">
                    {line.email && (
                        <div className="flex items-center gap-2 text-sm">
                            <svg className="h-4 w-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span className="text-gray-600 truncate">{line.email}</span>
                        </div>
                    )}
                    {line.phone && (
                        <div className="flex items-center gap-2 text-sm">
                            <svg className="h-4 w-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <span className="text-gray-600">{line.phone}</span>
                        </div>
                    )}
                    {line.address && (
                        <div className="flex items-start gap-2 text-sm">
                            <svg className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="text-gray-600 line-clamp-1">{line.address}</span>
                        </div>
                    )}
                    {!line.email && !line.phone && !line.address && (
                        <span className="text-sm text-gray-400">No contact info</span>
                    )}
                </div>
            </td>
            <td className="p-4">
                <div className="text-sm text-gray-500">
                    {formatDate(line.created_at)}
                </div>
            </td>
            <td className="p-4">
                <div className="flex items-center gap-2">
                    <Link
                        href={`/lines/${line.id}`}
                        className="inline-flex items-center gap-1 rounded px-3 py-1.5 text-sm bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                    >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        View
                    </Link>
                    
                    <Link
                        href={`/lines/${line.id}/edit`}
                        className="inline-flex items-center gap-1 rounded px-3 py-1.5 text-sm bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                    </Link>

                    <button
                        onClick={() => onDelete(line.id)}
                        className="inline-flex items-center gap-1 rounded px-3 py-1.5 text-sm bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                    >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    );
}

/* ========================
   EmptyState Component
======================== */
function EmptyState({ searchQuery }: { searchQuery: string }) {
    return (
        <tr>
            <td colSpan={6} className="p-8 text-center">
                <div className="flex flex-col items-center justify-center text-gray-400">
                    <svg className="h-12 w-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <p className="text-lg font-medium text-gray-500">
                        {searchQuery ? `No lines found for "${searchQuery}"` : 'No lines found'}
                    </p>
                    <p className="mt-1 text-sm">Try a different search or add a new line</p>
                </div>
            </td>
        </tr>
    );
}

/* ========================
   Pagination Component
======================== */
function Pagination({ 
    links, 
    currentSearch,
    onPageChange,
    isLoading = false 
}: { 
    links: PaginatedResponse<Line>['links'];
    currentSearch: string;
    onPageChange: (url: string) => void;
    isLoading?: boolean;
}) {
    const buildUrlWithSearch = useCallback((url: string | null) => {
        if (!url) return '#';
        
        try {
            const urlObj = new URL(url, window.location.origin);
            if (currentSearch) {
                urlObj.searchParams.set('search', currentSearch);
                urlObj.searchParams.set('page', '1'); // إعادة الصفحة للصفحة الأولى
            } else {
                urlObj.searchParams.delete('search');
            }
            
            return urlObj.pathname + urlObj.search;
        } catch (error) {
            console.error('Error building URL:', error);
            return url;
        }
    }, [currentSearch]);

    return (
        <nav className="flex items-center gap-1">
            {links.map((link, index) => {
                const url = buildUrlWithSearch(link.url);
                const isActive = link.active;
                const isDisabled = !link.url || isLoading;
                
                return (
                    <Link
                        key={index}
                        href={url}
                        preserveState
                        replace
                        dangerouslySetInnerHTML={{ __html: link.label }}
                        className={`flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors ${
                            isActive
                                ? 'bg-blue-600 text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100'
                        } ${
                            isDisabled
                                ? 'cursor-not-allowed opacity-40 pointer-events-none'
                                : ''
                        } border`}
                        onClick={(e) => {
                            if (isDisabled) {
                                e.preventDefault();
                            } else {
                                onPageChange(url);
                            }
                        }}
                    />
                );
            })}
        </nav>
    );
}

/* ========================
   Main Component
======================== */
export default function Index({ lines, filters }: PageProps) {
    /* ========================
       State & Refs
    ======================== */
    const [isSearching, setIsSearching] = useState(false);
    const [isDeleting, setIsDeleting] = useState<number | null>(null);
    const [searchKey, setSearchKey] = useState(0);
    
    const searchInputRef = useRef<HTMLInputElement>(null);
    
    /* ========================
       Search Form
    ======================== */
    const { data, setData, get } = useForm<{ search: string }>({
        search: filters.search ?? '',
    });

    /* ========================
       التركيز التلقائي عند تحميل الصفحة
    ======================== */
    useEffect(() => {
        // إذا كان هناك بحث مسبق، نعيد التركيز على حقل البحث
        if (filters.search && searchInputRef.current) {
            const timer = setTimeout(() => {
                searchInputRef.current?.focus();
                // وضع المؤشر في نهاية النص
                const length = searchInputRef.current?.value.length || 0;
                searchInputRef.current?.setSelectionRange(length, length);
            }, 100);
            
            return () => clearTimeout(timer);
        }
    }, [filters.search]);

    /* ========================
       Helper Functions
    ======================== */
    const performSearch = useCallback((searchValue: string, page: number = 1) => {
        setIsSearching(true);
        
        // حفظ موضع المؤشر الحالي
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
        
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `/lines?${queryString}` : '/lines';
        
        get(url, {
            preserveState: true,
            preserveScroll: true, // يحافظ على موقع التمرير
            replace: true,
            onFinish: () => {
                setIsSearching(false);
                
                // تحديث المفتاح لإعادة التركيز
                setSearchKey(prev => prev + 1);
                
                // إعادة التركيز على حقل البحث بعد انتهاء البحث
                setTimeout(() => {
                    if (searchInputRef.current) {
                        searchInputRef.current.focus();
                        
                        // استعادة موضع المؤشر
                        if (searchValue.length > 0) {
                            const newLength = searchInputRef.current.value.length;
                            const start = Math.min(currentSelection.start, newLength);
                            const end = Math.min(currentSelection.end, newLength);
                            searchInputRef.current.setSelectionRange(start, end);
                        } else {
                            // إذا كان الحقل فارغاً، وضع المؤشر في البداية
                            searchInputRef.current.setSelectionRange(0, 0);
                        }
                    }
                }, 50);
            },
        });
    }, [get]);

    /* ========================
       Debounced Search
    ======================== */
    const debouncedSearch = useDebouncedCallback((searchValue: string) => {
        performSearch(searchValue, 1);
    }, 400);

    /* ========================
       Event Handlers
    ======================== */
    const handleSearchChange = useCallback((value: string) => {
        setData('search', value);
        if (value !== data.search) {
            debouncedSearch(value);
        }
    }, [setData, data.search, debouncedSearch]);

    const handleManualSearch = useCallback(() => {
        performSearch(data.search, 1);
    }, [performSearch, data.search]);

    const handleClearSearch = useCallback(() => {
        setData('search', '');
        performSearch('', 1);
    }, [setData, performSearch]);

    const handlePageChange = useCallback((url: string) => {
        setIsSearching(true);
        get(url, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            onFinish: () => {
                setIsSearching(false);
                // إعادة التركيز بعد تغيير الصفحة
                setSearchKey(prev => prev + 1);
                setTimeout(() => {
                    searchInputRef.current?.focus();
                }, 50);
            },
        });
    }, [get]);

    const handleDelete = useCallback((id: number) => {
        if (!confirm('Are you sure you want to delete this line? This action cannot be undone.')) {
            return;
        }
        
        setIsDeleting(id);
        const link = document.createElement('a');
        link.href = `/lines/${id}`;
        link.setAttribute('data-method', 'delete');
        link.setAttribute('data-turbo-method', 'delete');
        link.click();
        
        // Reset deleting state after 2 seconds
        setTimeout(() => setIsDeleting(null), 2000);
    }, []);

    /* ========================
       Memoized Values
    ======================== */
    const statsCards = useMemo(() => [
        {
            title: 'Total Lines',
            value: lines.total,
            description: 'All registered shipping lines',
            icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
            )
        },
        {
            title: 'Showing',
            value: `${lines.from || 0}-${lines.to || 0}`,
            description: `of ${lines.total} total`,
            icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: 'Current Search',
            value: data.search || 'All lines',
            description: data.search ? 'Active filter' : 'No filter applied',
            icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            )
        },
        {
            title: 'Status',
            value: isSearching ? 'Searching...' : 'Ready',
            description: isSearching ? 'Please wait' : 'System is ready',
            icon: (
                <svg className={`h-6 w-6 ${isSearching ? 'text-yellow-500' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {isSearching ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    )}
                </svg>
            )
        }
    ], [lines, data.search, isSearching]);

    /* ========================
       Render
    ======================== */
    return (
        <AppSidebarLayout>
            {/* ================= Header ================= */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Shipping Lines</h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Manage all shipping lines and their contact information
                    </p>
                </div>

                <Link
                    href="/lines/create"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add New Line
                </Link>
            </div>

            {/* ================= Search ================= */}
            <div className="mb-6">
                <SearchBar
                    value={data.search}
                    onChange={handleSearchChange}
                    onSearch={handleManualSearch}
                    onClear={handleClearSearch}
                    isLoading={isSearching}
                    inputRef={searchInputRef}
                    searchKey={searchKey.toString()}
                />
                
                {/* Search tips */}
                <div className="mt-2 text-sm text-gray-500">
                    <p>Search by: name, email, phone, or address. Press Enter or click Search.</p>
                </div>
            </div>

            {/* ================= Stats Cards ================= */}
            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {statsCards.map((card, index) => (
                    <StatsCard key={index} {...card} />
                ))}
            </div>

            {/* ================= Table ================= */}
            <div className="overflow-hidden rounded-lg bg-white shadow-lg">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[800px]">
                        <thead className="border-b bg-gray-50">
                            <tr>
                                <th className="p-4 text-left text-sm font-medium text-gray-700">ID</th>
                                <th className="p-4 text-left text-sm font-medium text-gray-700">Name (EN)</th>
                                <th className="p-4 text-left text-sm font-medium text-gray-700">Name (AR)</th>
                                <th className="p-4 text-left text-sm font-medium text-gray-700">Contact Info</th>
                                <th className="p-4 text-left text-sm font-medium text-gray-700">Created</th>
                                <th className="p-4 text-left text-sm font-medium text-gray-700">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {lines.data.length === 0 ? (
                                <EmptyState searchQuery={data.search} />
                            ) : (
                                lines.data.map((line) => (
                                    <LineTableRow 
                                        key={line.id} 
                                        line={line} 
                                        onDelete={handleDelete}
                                    />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ================= Pagination ================= */}
            {lines.data.length > 0 && (
                <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <div className="text-sm text-gray-600">
                        <span>
                            Showing <span className="font-medium">{lines.from}</span> to{' '}
                            <span className="font-medium">{lines.to}</span> of{' '}
                            <span className="font-medium">{lines.total}</span> lines
                        </span>
                    </div>

                    <Pagination
                        links={lines.links}
                        currentSearch={data.search}
                        onPageChange={handlePageChange}
                        isLoading={isSearching}
                    />
                </div>
            )}

            {/* ================= Deletion Loading Overlay ================= */}
            {isDeleting && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="rounded-lg bg-white p-6 shadow-xl">
                        <div className="flex flex-col items-center gap-4">
                            <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
                            <div className="text-center">
                                <p className="font-medium text-gray-900">Deleting line...</p>
                                <p className="mt-1 text-sm text-gray-500">Please wait while we process your request</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AppSidebarLayout>
    );
}