import AppLayout from '@/layouts/app-layout';
import * as shipmentsRoutes from '@/routes/shipments/index';
import { type BreadcrumbItem } from '@/types';
import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Shipments', href: shipmentsRoutes.index.url() },
];

interface Shipment {
    id: number;
    shipment_no: string;
    supplier: any;
    pol: any;
    pod: any;
    pot: any;
    line: any;
    agent: any;
    vessel: any;
    etd: string;
    eta: string;
}

interface PageProps extends InertiaPageProps {
    shipments: {
        data: Shipment[];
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
    const { shipments, filters } = usePage<PageProps>().props;
    const { data, setData, get } = useForm({
        search: filters.search || '',
    });

    const [searchTerm, setSearchTerm] = useState(filters.search || '');

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchTerm(value);
        router.get(
            shipmentsRoutes.index.url(),
            { search: value },
            { preserveState: true, replace: true },
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Shipments" />
            <div className="rounded-xl bg-white p-6 shadow-md">
                <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <h1 className="text-2xl font-bold">Shipments</h1>
                    <Link
                        href={shipmentsRoutes.create.url()}
                        className="rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600"
                    >
                        + Add Shipment
                    </Link>
                </div>

                <input
                    type="text"
                    value={searchTerm}
                    onChange={handleSearch}
                    placeholder="Search..."
                    className="mb-4 w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none md:w-1/3"
                />

                <table className="w-full table-auto border-collapse overflow-hidden rounded-lg shadow-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-2 text-left">Shipment No</th>
                            <th className="px-4 py-2 text-left">Supplier</th>
                            <th className="px-4 py-2 text-left">Port (POL)</th>
                            <th className="px-4 py-2 text-left">Port (POD)</th>
                            <th className="px-4 py-2 text-left">Port (POT)</th>
                            <th className="px-4 py-2 text-left">Line</th>
                            <th className="px-4 py-2 text-left">Agent</th>
                            <th className="px-4 py-2 text-left">Vessel</th>
                            <th className="px-4 py-2 text-left">ETD</th>
                            <th className="px-4 py-2 text-left">ETA</th>
                            <th className="px-4 py-2 text-left">Actions</th>
                            <th className="px-4 py-2 text-left">Manag HBL</th>
                        </tr>
                    </thead>
                    <tbody>
                        {shipments.data.map((s) => (
                            <tr
                                key={s.id}
                                className="border-b hover:bg-gray-50"
                            >
                                <td className="px-4 py-2">{s.shipment_no}</td>
                                <td className="px-4 py-2">
                                    {s.supplier?.supplier_name_en}
                                </td>
                                <td className="px-4 py-2">
                                    {s.pol?.port_name_en}
                                </td>
                                <td className="px-4 py-2">
                                    {s.pod?.port_name_en}
                                </td>
                                <td className="px-4 py-2">
                                    {s.pot?.port_name_en}
                                </td>
                                <td className="px-4 py-2">
                                    {s.line?.line_name_en}
                                </td>
                                <td className="px-4 py-2">
                                    {s.agent?.agent_name_en}
                                </td>
                                <td className="px-4 py-2">
                                    {s.vessel?.vessel_name_en}
                                </td>
                                <td className="px-4 py-2">{s.etd}</td>
                                <td className="px-4 py-2">{s.eta}</td>
                                <td className="px-4 py-2">
                                    <button
                                        onClick={() =>
                                            router.get(
                                                shipmentsRoutes.edit.url({
                                                    shipment: s.id,
                                                }),
                                            )
                                        }
                                        className="text-blue-500 hover:underline"
                                    >
                                        Edit
                                    </button>
                                </td>
                                <td>
                                    <Link
                                        href={`/shipments/${s.id}/hbls`}
                                        className="text-blue-600 underline"
                                    >
                                        Manage HBLs
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="mt-4 flex flex-wrap gap-2">
                    {shipments.links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.url || ''}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`rounded px-3 py-1 ${link.active ? 'bg-blue-500 font-semibold text-white' : 'bg-gray-100 text-gray-700'}`}
                        />
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
