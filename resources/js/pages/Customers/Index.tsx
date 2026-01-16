import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Link } from '@inertiajs/react';

import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { useServerTable } from '@/hooks/useServerTable';
import { ServerTable, Column } from '@/components/ServerTable';
import ContactInfoView from '@/components/ContactInfoView';

import { Customer, PaginatedResponse } from '@/types/models';

interface PageProps extends InertiaPageProps {
    customers: PaginatedResponse<Customer>;
    filters: {
        search?: string;
    };
}

export default function Index({ customers, filters }: PageProps) {
    const table = useServerTable('/customers', filters);

    const columns: Column<Customer>[] = [
        {
            key: 'id',
            label: 'ID',
            render: c => <span className="text-gray-500">#{c.id}</span>,
        },
        {
            key: 'name',
            label: 'Customer',
            render: c => (
                <div>
                    <div className="font-medium">{c.customer_name_en}</div>
                    {c.customer_name_ar && (
                        <div className="text-xs text-gray-400">
                            {c.customer_name_ar}
                        </div>
                    )}
                </div>
            ),
        },
        {
            key: 'contact',
            label: 'Contact Info',
            render: c => (
                <ContactInfoView
                    contact={{
                        email: c.email,
                        phone: c.phone,
                        address: c.address,
                    }}
                />
            ),
        },
        {
            key: 'actions',
            label: 'Actions',
            render: c => (
                <div className="flex gap-2">
                    <Link
                        href={`/customers/${c.id}/edit`}
                        className="text-blue-600"
                    >
                        Edit
                    </Link>
                </div>
            ),
        },
    ];

    return (
        <AppSidebarLayout>
            <h1 className="mb-4 text-2xl font-bold">Customers</h1>

            {/* Search */}
            <input
                value={table.filters.search ?? ''}
                onChange={e => table.setSearch(e.target.value)}
                className="mb-4 w-full max-w-md rounded border px-3 py-2"
                placeholder="Search customers..."
            />

            <ServerTable
                data={customers.data}
                columns={columns}
            />

            {/* Pagination */}
            <div className="mt-6 flex gap-1">
                {customers.links.map((link, i) => (
                    <button
                        key={i}
                        disabled={!link.url}
                        onClick={() => {
                            if (!link.url) return;
                            const page = Number(
                                new URL(link.url).searchParams.get('page')
                            );
                            table.goToPage(page);
                        }}
                        className={`px-3 py-1 border rounded ${
                            link.active && 'bg-blue-600 text-white'
                        }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ))}
            </div>
        </AppSidebarLayout>
    );
}


/*     

<div className="flex gap-1">
                        {customers.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                data={data.search ? { search: data.search } : undefined}
                                preserveState
                                replace
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className="px-3 py-2 border rounded text-sm"
                            />
                        ))}

                    </div>
                </div>














import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Customer, PaginatedResponse } from '@/types/models';
import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { Link } from '@inertiajs/react';
import ContactInfoView from '@/components/ContactInfo';
import { ServerTable } from '@/components/ServerTable';
import { useServerTable } from '@/hooks/useServerTable';

interface PageProps extends InertiaPageProps {
    customers: PaginatedResponse<Customer>;
    filters: {
        search?: string;
    };
}
export default function Index({ customers, filters }: PageProps) {
    const table = useServerTable('/customers', filters);

   



    return (
        <AppSidebarLayout>
            <input
                value={table.filters.search ?? ''}
                onChange={(e) => table.setSearch(e.target.value)}
                className="mb-4 w-full max-w-md rounded border px-3 py-2"
                placeholder="Search customers..."
            />

            <ServerTable
                data={customers.data}
                columns={[
                    { key: 'id', label: 'ID' },
                    { key: 'customer_name_en', label: 'Name (EN)' },
                    { key: 'customer_name_ar', label: 'Name (AR)' },
                  {
    key: 'contact',
    label: 'Contact Info',
    render: (customer) => (
        <ContactInfoView
            contact={{
                email: customer.email,
                phone: customer.phone,
                address: customer.address,
            }}
        />
    ),
}
                    {
                        key: 'actions',
                        label: 'Actions',
                        render: (c) => (
                            <Link
                                href={`/customers/${c.id}/edit`}
                                className="text-blue-600"
                            >
                                Edit
                            </Link>
                        ),
                    },
                ]}
            />

          
            <div className="mt-4 flex gap-2">
                {customers.links.map((link, i) => (
                    <button
                        key={i}
                        disabled={!link.url}
                        onClick={() =>
                            link.url &&
                            table.goToPage(
                                Number(new URL(link.url).searchParams.get('page'))
                            )
                        }
                        className={`px-3 py-1 border rounded ${
                            link.active && 'bg-blue-600 text-white'
                        }`}
                    >
                        <span dangerouslySetInnerHTML={{ __html: link.label }} />
                    </button>
                ))}
            </div>
        </AppSidebarLayout>
    );
}

*/