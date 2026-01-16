// components/data-table/SearchBar.tsx
import React, { RefObject } from 'react';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    onSearch: () => void;
    onClear: () => void;
    isLoading?: boolean;
    inputRef: RefObject<HTMLInputElement | null>; // ⬅️ تم التعديل هنا
    searchKey: string;
    placeholder?: string;
}

export default function SearchBar({
    value,
    onChange,
    onSearch,
    onClear,
    isLoading = false,
    inputRef,
    searchKey,
    placeholder = 'Search...'
}: SearchBarProps) {
    return (
        <div className="relative max-w-md">
            <div className="flex gap-2">
                <div className="flex-1 relative">
                    <input
                        key={`search-input-${searchKey}`}
                        ref={inputRef}
                        type="text"
                        placeholder={placeholder}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        className="w-full rounded-lg border px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        onKeyDown={(e) => e.key === 'Enter' && onSearch()}
                        disabled={isLoading}
                    />
                    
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