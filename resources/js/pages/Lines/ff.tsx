import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Line, PaginatedResponse } from '@/types/models';
import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { Link, useForm } from '@inertiajs/react';
import { useEffect, useRef } from 'react';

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
   Component
======================== */
export default function Index({ lines, filters }: PageProps) {
    /* ========================
       Refs
    ======================== */
    const isInitialMount = useRef(true);
    const prevSearchRef = useRef(filters.search);
    
    /* ========================
       Search Form
    ======================== */
    const { data, setData, get } = useForm<{ search: string }>({
        search: filters.search ?? '',
    });

    /* ========================
       Debounced Search with Pagination Fix
    ======================== */
    useEffect(() => {
        // نتخطى التشغيل الأول عند تحميل الصفحة
        if (isInitialMount.current) {
            isInitialMount.current = false;
            prevSearchRef.current = data.search;
            return;
        }

        // نتحقق إذا تغير البحث فعلاً
        if (data.search === prevSearchRef.current) {
            return;
        }

        // نحدّث المرجع
        prevSearchRef.current = data.search;

        const timeout = setTimeout(() => {
            const url = data.search 
                ? `/lines?search=${encodeURIComponent(data.search)}`
                : '/lines';
            
            get(url, {
                preserveState: true,
                replace: true,
            });
        }, 400);

        return () => {
            clearTimeout(timeout);
        };
    }, [data.search]);

    /* ========================
       Handle Manual Search
    ======================== */
    const handleManualSearch = () => {
        if (data.search === prevSearchRef.current) return;
        
        prevSearchRef.current = data.search;
        
        const url = data.search 
            ? `/lines?search=${encodeURIComponent(data.search)}`
            : '/lines';
        
        get(url, {
            preserveState: true,
            replace: true,
        });
    };

    /* ========================
       Handle Clear Search
    ======================== */
    const handleClearSearch = () => {
        setData('search', '');
        // البحث سيتم تلقائياً بسبب تغيير data.search
    };

    /* ========================
       Format Date for Display
    ======================== */
    const formatDate = (dateString?: string) => {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <AppSidebarLayout>
            {/* ================= Header ================= */}
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Lines</h1>

                <Link
                    href="/lines/create"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700"
                >
                    + Add New Line
                </Link>
            </div>

            {/* ================= Search ================= */}
            <div className="mb-6">
                <div className="relative max-w-md">
                    <div className="flex gap-2">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                placeholder="Search by name, email, or phone..."
                                value={data.search}
                                onChange={(e) => setData('search', e.target.value)}
                                className="w-full rounded-lg border px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleManualSearch();
                                    }
                                }}
                            />
                            
                            {/* زر مسح البحث */}
                            {data.search && (
                                <button
                                    onClick={handleClearSearch}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    title="Clear search"
                                    type="button"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                        
                        <button
                            onClick={handleManualSearch}
                            className="rounded-lg bg-blue-600 px-4 py-2.5 text-white hover:bg-blue-700"
                            type="button"
                        >
                            Search
                        </button>
                    </div>
                </div>
            </div>

            {/* ================= Stats Cards ================= */}
            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
                <div className="rounded-lg bg-white p-4 shadow">
                    <h3 className="text-sm font-medium text-gray-500">Total Lines</h3>
                    <p className="mt-1 text-2xl font-bold">{lines.total}</p>
                </div>
                <div className="rounded-lg bg-white p-4 shadow">
                    <h3 className="text-sm font-medium text-gray-500">Showing</h3>
                    <p className="mt-1 text-2xl font-bold">
                        {lines.from || 0}-{lines.to || 0}
                    </p>
                </div>
                <div className="rounded-lg bg-white p-4 shadow">
                    <h3 className="text-sm font-medium text-gray-500">Current Search</h3>
                    <p className="mt-1 truncate font-medium">
                        {data.search || 'All lines'}
                    </p>
                </div>
                <div className="rounded-lg bg-white p-4 shadow">
                    <h3 className="text-sm font-medium text-gray-500">Status</h3>
                    <p className="mt-1 font-medium text-green-600">
                        Ready
                    </p>
                </div>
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
                                <tr>
                                    <td colSpan={6} className="p-8 text-center">
                                        <div className="flex flex-col items-center justify-center text-gray-400">
                                            <svg className="h-12 w-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                            <p className="text-lg font-medium text-gray-500">
                                                {data.search ? `No lines found for "${data.search}"` : 'No lines found'}
                                            </p>
                                            <p className="mt-1 text-sm">Try a different search or add a new line</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                lines.data.map((line) => (
                                    <tr
                                        key={line.id}
                                        className="hover:bg-gray-50 transition-colors"
                                    >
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
                                                        <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                        </svg>
                                                        <span className="text-gray-600">{line.email}</span>
                                                    </div>
                                                )}
                                                {line.phone && (
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                        </svg>
                                                        <span className="text-gray-600">{line.phone}</span>
                                                    </div>
                                                )}
                                                {line.address && (
                                                    <div className="flex items-start gap-2 text-sm">
                                                        <svg className="h-4 w-4 mt-0.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                                            <div className="flex items-center gap-3">
                                                <Link
                                                    href={`/lines/${line.id}`}
                                                    className="inline-flex items-center gap-1 rounded px-3 py-1.5 text-sm bg-blue-50 text-blue-700 hover:bg-blue-100"
                                                >
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                    View
                                                </Link>
                                                
                                                <Link
                                                    href={`/lines/${line.id}/edit`}
                                                    className="inline-flex items-center gap-1 rounded px-3 py-1.5 text-sm bg-gray-50 text-gray-700 hover:bg-gray-100"
                                                >
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                    Edit
                                                </Link>

                                                <Link
                                                    as="button"
                                                    method="delete"
                                                    href={`/lines/${line.id}`}
                                                    className="inline-flex items-center gap-1 rounded px-3 py-1.5 text-sm bg-red-50 text-red-700 hover:bg-red-100"
                                                    onClick={(e) => {
                                                        if (!confirm('Are you sure you want to delete this line?')) {
                                                            e.preventDefault();
                                                        }
                                                    }}
                                                >
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                    Delete
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ================= Pagination with Search Preservation ================= */}
            {lines.data.length > 0 && (
                <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <div className="text-sm text-gray-600">
                        <span>
                            Showing <span className="font-medium">{lines.from}</span> to{' '}
                            <span className="font-medium">{lines.to}</span> of{' '}
                            <span className="font-medium">{lines.total}</span> lines
                        </span>
                    </div>

                    <nav className="flex items-center gap-1">
                        {lines.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                // ⬇️ مهم: نرسل قيمة البحث مع Pagination
                                data={data.search ? { search: data.search } : undefined}
                                preserveState
                                replace
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors ${
                                    link.active
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                } ${
                                    !link.url
                                        ? 'cursor-not-allowed opacity-40'
                                        : ''
                                } border`}
                            />
                        ))}
                    </nav>
                </div>
            )}
        </AppSidebarLayout>
    );
}