// components/data-table/Pagination.tsx
import React, { useCallback } from 'react';
import { Link } from '@inertiajs/react';

interface PaginationProps {
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
    currentSearch: string;
    onPageChange: (url: string) => void;
    isLoading?: boolean;
}

export default function Pagination({
    links,
    currentSearch,
    onPageChange,
    isLoading = false
}: PaginationProps) {
    const buildUrlWithSearch = useCallback((url: string | null) => {
        if (!url) return '#';
        
        try {
            const urlObj = new URL(url, window.location.origin);
            if (currentSearch) {
                urlObj.searchParams.set('search', currentSearch);
                urlObj.searchParams.set('page', '1');
            } else {
                urlObj.searchParams.delete('search');
            }
            
            return urlObj.pathname + urlObj.search;
        } catch (error) {
            console.error('Error building URL:', error);
            return url || '#';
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
                            } else if (onPageChange) {
                                e.preventDefault();
                                onPageChange(url);
                            }
                        }}
                    />
                );
            })}
        </nav>
    );
}