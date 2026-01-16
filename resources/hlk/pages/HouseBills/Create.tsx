import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import {
    Shipment,
    Customer,
    Shipper,
    Container
} from '@/types/models';


interface Props {
    shipment: Shipment;
    customers: Customer[];
    shippers: Shipper[];
}
export default function Create({ shipment, customers, shippers }: Props) {

    const [containers, setContainers] = useState<Container[]>([
        {
            container_number: '',
            container_type: '',
            container_volume: '',
            container_weight: '',
        },
    ]);

    const form = useForm({
        customer_id: '',
        shipper_id: '',
        house_bill_no: '',
        containers: containers,
    });
const updateContainer = (
    index: number,
    field: keyof Container,
    value: string
) => {
    const updated = [...containers];
    updated[index] = { ...updated[index], [field]: value };
    setContainers(updated);
    form.setData('containers', updated);
};

const addContainer = () => {
    const updated = [
        ...containers,
        {
            container_number: '',
            container_type: '',
            container_volume: '',
            container_weight: '',
        },
    ];

    setContainers(updated);
    form.setData('containers', updated);
};
const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.post(
        `/shipments/${shipment.id}/hbls`,
        form.data
    );
};
    return (
        <AppSidebarLayout>
            <h1 className="mb-6 text-xl font-bold">
                Create HBL – MBL {shipment.master_bill_no}
            </h1>

            <form onSubmit={submit} className="max-w-4xl space-y-6">
                <div className="grid grid-cols-3 gap-4">
                    <input
                        placeholder="House Bill No"
                        className="border p-2"
                        value={form.data.house_bill_no}
                        onChange={(e) =>
                            form.setData('house_bill_no', e.target.value)
                        }
                    />

                    <select
                        className="border p-2"
                        value={form.data.customer_id}
                        onChange={(e) =>
                            form.setData('customer_id', e.target.value)
                        }
                    >
                        <option value="">Select Customer</option>
                        {customers.map((c: any) => (
                            <option key={c.id} value={c.id}>
                                {c.customer_name_en}
                            </option>
                        ))}
                    </select>

                    <select
                        className="border p-2"
                        value={form.data.shipper_id}
                        onChange={(e) =>
                            form.setData('shipper_id', e.target.value)
                        }
                    >
                        <option value="">Select Shipper</option>
                        {shippers.map((s: any) => (
                            <option key={s.id} value={s.id}>
                                {s.shipper_name_en}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Containers */}
                <div className="rounded bg-gray-50 p-4">
                    <h3 className="mb-4 font-semibold">Containers</h3>

                    {form.data.containers.map((container, index) => (
                        <div
                            key={index}
                            className="mb-3 grid grid-cols-4 gap-3"
                        >
                            <input
                                placeholder="Container No"
                                value={container.container_number}
                                onChange={(e) =>
                                    updateContainer(
                                        index,
                                        'container_number',
                                        e.target.value,
                                    )
                                }
                                className="border p-2"
                            />

                            <input
                                placeholder="Type"
                                value={container.container_type}
                                onChange={(e) =>
                                    updateContainer(
                                        index,
                                        'container_type',
                                        e.target.value,
                                    )
                                }
                                className="border p-2"
                            />

                            <input
                                placeholder="Volume"
                                value={container.container_volume}
                                onChange={(e) =>
                                    updateContainer(
                                        index,
                                        'container_volume',
                                        e.target.value,
                                    )
                                }
                                className="border p-2"
                            />

                            <input
                                placeholder="Weight"
                                value={container.container_weight}
                                onChange={(e) =>
                                    updateContainer(
                                        index,
                                        'container_weight',
                                        e.target.value,
                                    )
                                }
                                className="border p-2"
                            />
                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addContainer}
                        className="mt-3 rounded bg-gray-200 px-4 py-2"
                    >
                        + Add Container
                    </button>
                </div>

                <button
                    type="submit"
                    disabled={form.processing}
                    className="rounded bg-blue-600 px-6 py-2 text-white"
                >
                    Save HBL (Without DO)
                </button>
            </form>
        </AppSidebarLayout>
    );
}
