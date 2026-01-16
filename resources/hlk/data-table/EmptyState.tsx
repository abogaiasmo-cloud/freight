// components/data-table/EmptyState.tsx
import React from 'react';

interface EmptyStateProps {
    searchQuery: string;
    message?: string;
    description?: string;
}

export default function EmptyState({
    searchQuery,
    message,
    description = 'Try a different search or add new data'
}: EmptyStateProps) {
    const defaultMessage = searchQuery 
        ? `No results found for "${searchQuery}"`
        : 'No data available';

    return (
        <tr>
            <td colSpan={100} className="p-8 text-center">
                <div className="flex flex-col items-center justify-center text-gray-400">
                    <svg className="h-12 w-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <p className="text-lg font-medium text-gray-500">
                        {message || defaultMessage}
                    </p>
                    <p className="mt-1 text-sm">{description}</p>
                </div>
            </td>
        </tr>
    );
}