// components/data-table/StatsCards.tsx
import React from 'react';
import { PaginatedResponse } from '@/types/models';

interface StatsCardsProps<T> {
    data: PaginatedResponse<T>;
    search: string;
    isSearching: boolean;
    customStats?: Array<{
        title: string;
        value: string | number;
        description?: string;
        icon?: React.ReactNode;
    }>;
}

export default function StatsCards<T>({
    data,
    search,
    isSearching,
    customStats
}: StatsCardsProps<T>) {
    const defaultStats = [
        {
            title: 'Total',
            value: data.total,
            description: 'All records',
            icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
            )
        },
        {
            title: 'Showing',
            value: `${data.from || 0}-${data.to || 0}`,
            description: `of ${data.total} total`,
            icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: 'Current Search',
            value: search || 'All records',
            description: search ? 'Active filter' : 'No filter',
            icon: (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            )
        },
        {
            title: 'Status',
            value: isSearching ? 'Searching...' : 'Ready',
            description: isSearching ? 'Please wait' : 'System ready',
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
    ];

    const stats = customStats || defaultStats;

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <div key={index} className="rounded-lg bg-white p-4 shadow transition-shadow hover:shadow-md">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-sm font-medium text-gray-500">{stat.title}</h3>
                            <p className="mt-1 text-2xl font-bold text-gray-900">{stat.value}</p>
                            {stat.description && (
                                <p className="mt-1 text-sm text-gray-500">{stat.description}</p>
                            )}
                        </div>
                        {stat.icon && (
                            <div className="text-gray-400">
                                {stat.icon}
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}