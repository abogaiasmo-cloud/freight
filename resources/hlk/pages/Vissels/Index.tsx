import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';

interface Vessel {
    id: number;
    vessel_name_en: string;
    vessel_name_ar: string;
    country: string;
}

interface PageProps extends InertiaPageProps {
    vessels: {
        data: Vessel[];
        links: any[];
        from: number;
        to: number;
        total: number;
    };
}

export default function Index() {
    const { vessels } = usePage<PageProps>().props;

    return (
        <AppSidebarLayout>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="p-3 text-2xl font-bold">Vessels</h1>

                <Link
                    href="/vessels/create"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700"
                >
                    + Add New Vessel
                </Link>
            </div>

            <div className="overflow-hidden rounded-lg bg-white shadow-lg">
                <table className="w-full">
                    <thead className="border-b bg-gray-100">
                        <tr>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3 text-left">Vessel Name (EN)</th>
                            <th className="p-3 text-left">Vessel Name (AR)</th>
                            <th className="p-3 text-left">Country</th>
                            <th className="p-3 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {vessels.data.map((vessel) => (
                            <tr
                                key={vessel.id}
                                className="border-b transition hover:bg-gray-50"
                            >
                                <td className="p-3">{vessel.id}</td>
                                <td className="p-3">{vessel.vessel_name_en}</td>
                                <td className="p-3">{vessel.vessel_name_ar}</td>
                                <td className="p-3">{vessel.country}</td>

                                <td className="flex gap-2 p-3">
                                    <Link
                                        href={`/vessels/${vessel.id}/edit`}
                                        className="font-medium text-blue-600 hover:text-blue-800"
                                    >
                                        Edit
                                    </Link>

                                    <Link
                                        as="button"
                                        method="delete"
                                        href={`/vessels/${vessel.id}`}
                                        className="font-medium text-red-600 hover:text-red-800"
                                        onClick={(e) => {
                                            if (
                                                !confirm(
                                                    'Are you sure you want to delete this vessel?',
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
                    Showing {vessels.from} to {vessels.to} of {vessels.total}
                </p>

                <div className="flex gap-1">
                    {vessels.links.map((link, index) => (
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
