import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { Link, router } from '@inertiajs/react';

import { Shipment, HouseBill, PaginatedResponse } from '@/types/models';

interface Props {
    shipment: Shipment;
    houseBills: PaginatedResponse<HouseBill>;
}

export default function Index({ shipment, houseBills }: Props) {

    return (
        <AppSidebarLayout>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="mb-4 text-2xl font-bold">
                    HBLs for MBL: {shipment.master_bill_no}
                </h1>

                <Link
                    href={`/shipments/${shipment.id}/hbls/create`}
                    className="rounded bg-blue-600 px-4 py-2 text-white"
                >
                    Add HBL
                </Link>
            </div>

            <div className="rounded bg-white shadow">
                <table className="w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3 text-left">MBL</th>
                            <th className="p-3 text-left">HBL</th>
                            <th className="p-3 text-left">Customer</th>
                            <th className="p-3 text-left">Shipper</th>
                            <th className="p-3 text-left">DO</th>
                            <th className="p-3 text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {houseBills.data.map((hbl: any) => (
                            <tr key={hbl.hbl_id} className="border-t">
                                <td className="p-3">
                                    {hbl.shipment?.master_bill_no ?? '-'}
                                </td>
                                <td className="p-3 font-semibold">
                                    {hbl.house_bill_no}
                                </td>
                                <td className="p-3">
                                    {hbl.customer?.customer_name_en ?? '-'}
                                </td>
                                <td className="p-3">
                                    {hbl.shipper?.shipper_name_en ?? '-'}
                                </td>
                                <td className="p-3">
                                    {hbl.delivery_order ? (
                                        <span className="rounded bg-green-100 px-2 py-1 text-xs text-green-700">
                                            {hbl.delivery_order}
                                        </span>
                                    ) : (
                                        <span className="rounded bg-yellow-100 px-2 py-1 text-xs text-yellow-700">
                                            Pending
                                        </span>
                                    )}
                                </td>

                                <td className="p-3 text-center">
                                    {!hbl.delivery_order && (
                                        <button
                                            onClick={() =>
                                                router.post(
                                                    `/hbls/${hbl.hbl_id}/confirm`,
                                                )
                                            }
                                            className="text-blue-600 hover:underline"
                                        >
                                            Confirm
                                        </button>
                                    )}

                                    <a
                                        href={`/hbls/${hbl.hbl_id}/do/print`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="ml-3 text-green-600 hover:underline"
                                    >
                                        Print DO
                                    </a>
                                    <Link
                                        href={`/hbls/${hbl.hbl_id}`}
                                        className="mr-3 text-indigo-600 hover:underline"
                                    >
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Pagination */}
                <div className="flex flex-wrap gap-2 p-4">
                    {houseBills.links.map((link: any, i: number) => (
                        <Link
                            key={i}
                            href={link.url ?? ''}
                            className={`rounded border px-3 py-1 ${
                                link.active
                                    ? 'bg-blue-600 text-white'
                                    : 'hover:bg-gray-100'
                            }`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            </div>
        </AppSidebarLayout>
    );
}
