import ShipmentForm from '@/Components/ShipmentForm';
import AppLayout from '@/layouts/app-layout';
import * as shipmentsRoutes from '@/routes/shipments/index';
import { Head } from '@inertiajs/react';

const breadcrumbs = (shipment) => [
    { title: 'Shipments', href: shipmentsRoutes.index.url() },
    {
        title: 'Edit',
        href: shipmentsRoutes.edit.url({ shipment: shipment.id }),
    },
];

export default function Edit({
    shipment,
    suppliers,
    ports,
    lines,
    agents,
    vessels,
}) {
    return (
        <AppLayout breadcrumbs={breadcrumbs(shipment)}>
            <Head title="Edit Shipment" />
            <div className="rounded-xl bg-white p-6 shadow-md">
                <h1 className="mb-6 text-2xl font-bold">Edit Shipment</h1>
                <ShipmentForm
                    data={shipment}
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
