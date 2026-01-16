import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Link, useForm, usePage } from '@inertiajs/react';

interface Port {
    id: number;
    port_name_en: string;
    port_name_ar: string;
    country: string;
}

interface PageProps extends InertiaPageProps {
    port: Port;
}

export default function Edit() {
    const { props } = usePage<PageProps>();
    const port = props.port;

    const { data, setData, put, processing, errors } = useForm({
        port_name_en: port.port_name_en,
        port_name_ar: port.port_name_ar,
        country: port.country,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(`/ports/${port.id}`);
    }

    const inputClass =
        'w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500';

    return (
        <AppSidebarLayout>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="p-3 text-2xl font-bold text-gray-800">
                    Edit Port
                </h1>

                <Link
                    href="/ports"
                    className="rounded-lg bg-gray-200 px-4 py-2 text-gray-800 transition hover:bg-gray-300"
                >
                    Back
                </Link>
            </div>

            <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-md">
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Port Name EN */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700">
                            Port Name (EN)
                        </label>
                        <input
                            type="text"
                            value={data.port_name_en}
                            onChange={(e) =>
                                setData('port_name_en', e.target.value)
                            }
                            className={inputClass}
                            required
                        />
                        {errors.port_name_en && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.port_name_en}
                            </p>
                        )}
                    </div>

                    {/* Port Name AR */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700">
                            Port Name (AR)
                        </label>
                        <input
                            type="text"
                            value={data.port_name_ar}
                            onChange={(e) =>
                                setData('port_name_ar', e.target.value)
                            }
                            className={inputClass}
                            required
                        />
                        {errors.port_name_ar && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.port_name_ar}
                            </p>
                        )}
                    </div>

                    {/* Country */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700">
                            Country
                        </label>
                        <input
                            type="text"
                            value={data.country}
                            onChange={(e) => setData('country', e.target.value)}
                            className={inputClass}
                            required
                        />
                        {errors.country && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.country}
                            </p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3">
                        <Link
                            href="/ports"
                            className="rounded-lg bg-gray-200 px-4 py-2 text-gray-700 transition hover:bg-gray-300"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:opacity-50"
                        >
                            {processing ? 'Updating...' : 'Update Port'}
                        </button>
                    </div>
                </form>
            </div>
        </AppSidebarLayout>
    );
}
