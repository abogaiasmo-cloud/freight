import ShipmentForm from '@/Components/ShipmentForm';
import AppLayout from '@/layouts/app-layout';
import * as shipmentsRoutes from '@/routes/shipments/index';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Shipments', href: shipmentsRoutes.index.url() },
    { title: 'Create', href: shipmentsRoutes.create.url() },
];

export default function Create({ suppliers, ports, lines, agents, vessels }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Shipment" />
            <div className="rounded-xl bg-white p-6 shadow-md">
                <h1 className="mb-6 text-2xl font-bold">Create Shipment</h1>
                <Link
                    href="/shipments"
                    className="rounded-lg bg-gray-200 px-4 py-2 text-gray-800 transition hover:bg-gray-300"
                >
                    Back
                </Link>
                <ShipmentForm
                    suppliers={suppliers}
                    ports={ports}
                    lines={lines}
                    agents={agents}
                    vessels={vessels}
                />
            </div>
        </AppLayout>
    );
}
