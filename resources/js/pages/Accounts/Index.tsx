import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Link, useForm, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

interface Account {
    id: number;
    account_name_en: string;
    account_name_ar: string;
    address: string;
    email: string;
    phone: string;
}

interface PageProps extends InertiaPageProps {
    accounts: {
        data: Account[];
        links: any[];
        from: number;
        to: number;
        total: number;
    };
    filters: {
        search?: string;
    };
}

export default function Index() {
    const { accounts, filters } = usePage<PageProps>().props;

    // ✔ حالة الفلاتر + البحث
    const { data, setData, get } = useForm({
        search: filters.search || '',
    });

    // ✔ Debounce — يمنع إرسال طلب عند كل حرف
    useEffect(() => {
        const delay = setTimeout(() => {
            get('/accounts', {
                preserveState: true,
                replace: true,
            });
        }, 400);

        return () => clearTimeout(delay);
    }, [data.search]);

    return (
        <AppSidebarLayout>
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
                <h1 className="p-3 text-2xl font-bold">Accounts</h1>

                <Link
                    href="/accounts/create"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700"
                >
                    + Add New Account
                </Link>
            </div>

            {/* Search Box */}
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search accounts..."
                    value={data.search}
                    onChange={(e) => setData('search', e.target.value)}
                    className="mb-4 w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none md:w-1/3"
                />
            </div>

            <div className="overflow-hidden rounded-lg bg-white shadow-lg">
                <table className="w-full">
                    <thead className="border-b bg-gray-100">
                        <tr>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3 text-left">Account Name (EN)</th>
                            <th className="p-3 text-left">Account Name (AR)</th>
                            <th className="p-3 text-left">Address</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">Phone</th>
                            <th className="p-3 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {accounts.data.map((account) => (
                            <tr
                                key={account.id}
                                className="border-b transition hover:bg-gray-50"
                            >
                                <td className="p-3">{account.id}</td>
                                <td className="p-3">
                                    {account.account_name_en}
                                </td>
                                <td className="p-3">
                                    {account.account_name_ar}
                                </td>
                                <td className="p-3">{account.address}</td>
                                <td className="p-3">{account.email}</td>
                                <td className="p-3">{account.phone}</td>

                                <td className="flex gap-2 p-3">
                                    <Link
                                        href={`/accounts/${account.id}/edit`}
                                        className="font-medium text-blue-600 hover:text-blue-800"
                                    >
                                        Edit
                                    </Link>

                                    <Link
                                        as="button"
                                        method="delete"
                                        href={`/accounts/${account.id}`}
                                        className="font-medium text-red-600 hover:text-red-800"
                                        onClick={(e) => {
                                            if (
                                                !confirm(
                                                    'Are you sure you want to delete this account?',
                                                )
                                            ) {
                                                e.preventDefault();
                                            }
                                        }}
                                    >
                                        Delete
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
                <p className="text-gray-600">
                    Showing {accounts.from} to {accounts.to} of {accounts.total}
                </p>

                <div className="flex gap-1">
                    {accounts.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.url || ''}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`rounded border px-3 py-2 ${link.active ? 'bg-blue-600 text-white' : 'bg-white hover:bg-gray-100'} ${!link.url ? 'cursor-not-allowed opacity-50' : ''} `}
                        />
                    ))}
                </div>
            </div>
        </AppSidebarLayout>
    );
}
