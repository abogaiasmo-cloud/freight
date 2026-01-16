import { ReactNode } from 'react';

export interface Column<T> {
    key: string;
    label: string;
    render: (row: T) => ReactNode;
}

interface Props<T> {
    data: T[];
    columns: Column<T>[];
    emptyMessage?: string;
}

export default function DataTable<T>({
    data,
    columns,
    emptyMessage = 'No records found',
}: Props<T>) {
    return (
        <div className="overflow-hidden rounded-lg bg-white shadow">
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                    <thead className="bg-gray-100 border-b">
                        <tr>
                            {columns.map(col => (
                                <th
                                    key={col.key}
                                    className="p-3 text-left font-medium text-gray-600"
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="p-8 text-center text-gray-400"
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            data.map((row, index) => (
                                <tr
                                    key={index}
                                    className="border-b hover:bg-gray-50"
                                >
                                    {columns.map(col => (
                                        <td key={col.key} className="p-3">
                                            {col.render(row)}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
