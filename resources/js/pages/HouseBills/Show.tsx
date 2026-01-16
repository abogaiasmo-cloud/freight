import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';

export default function Show({ hbl }: any) {
    return (
        <AppSidebarLayout>
            <h1 className="mb-4 text-xl font-bold">HBL: {hbl.house_bill_no}</h1>

            <div className="mb-6 space-y-1">
                <p>
                    <strong>MBL:</strong> {hbl.shipment.master_bill_no}
                </p>
                <p>
                    <strong>Customer:</strong> {hbl.customer.customer_name_en}
                </p>
                <p>
                    <strong>DO:</strong> {hbl.delivery_order ?? 'Pending'}
                </p>
            </div>

            <div className="rounded bg-white shadow">
                <table className="w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3">Container No</th>
                            <th className="p-3">Type</th>
                            <th className="p-3">Volume</th>
                            <th className="p-3">Weight</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hbl.containers.map((c: any, i: number) => (
                            <tr key={i} className="border-t">
                                <td className="p-3">{c.container_number}</td>
                                <td className="p-3">{c.container_type}</td>
                                <td className="p-3">{c.container_volume}</td>
                                <td className="p-3">{c.container_weight}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AppSidebarLayout>
    );
}
