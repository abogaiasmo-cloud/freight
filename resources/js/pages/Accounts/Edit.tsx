import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { Link, useForm, usePage } from '@inertiajs/react';

interface Customer {
    id: number;
    customer_name_en: string;
    customer_name_ar: string;
    address: string;
    email: string;
    phone: string;
}

interface PageProps extends InertiaPageProps {
    customer: Customer;
}

export default function Edit() {
    const { props } = usePage<PageProps>();
    const customer = props.customer;

    const { data, setData, put, processing, errors } = useForm({
        customer_name_en: customer.customer_name_en,
        customer_name_ar: customer.customer_name_ar,
        address: customer.address,
        email: customer.email,
        phone: customer.phone,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(`/customers/${customer.id}`);
    }

    const inputClass =
        'w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500';

    return (
        <AppSidebarLayout>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="p-3 text-2xl font-bold text-gray-800">
                    Edit Customer
                </h1>

                <Link
                    href="/customers"
                    className="rounded-lg bg-gray-200 px-4 py-2 text-gray-800 transition hover:bg-gray-300"
                >
                    Back
                </Link>
            </div>

            <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-md">
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Customer Name EN */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700">
                            Customer Name (EN)
                        </label>
                        <input
                            type="text"
                            value={data.customer_name_en}
                            onChange={(e) =>
                                setData('customer_name_en', e.target.value)
                            }
                            className={inputClass}
                            required
                        />
                        {errors.customer_name_en && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.customer_name_en}
                            </p>
                        )}
                    </div>

                    {/* Customer Name AR */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700">
                            Customer Name (AR)
                        </label>
                        <input
                            type="text"
                            value={data.customer_name_ar}
                            onChange={(e) =>
                                setData('customer_name_ar', e.target.value)
                            }
                            className={inputClass}
                            required
                        />
                        {errors.customer_name_ar && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.customer_name_ar}
                            </p>
                        )}
                    </div>

                    {/* Address */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700">
                            Address
                        </label>
                        <input
                            type="text"
                            value={data.address}
                            onChange={(e) => setData('address', e.target.value)}
                            className={inputClass}
                            required
                        />
                        {errors.address && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.address}
                            </p>
                        )}
                    </div>
                    {/* Email */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            type="text"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className={inputClass}
                            required
                        />
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.email}
                            </p>
                        )}
                    </div>
                    {/* Phone */}
                    <div>
                        <label className="mb-1 block font-medium text-gray-700">
                            Phone
                        </label>
                        <input
                            type="text"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            className={inputClass}
                            required
                        />
                        {errors.phone && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.phone}
                            </p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3">
                        <Link
                            href="/customers"
                            className="rounded-lg bg-gray-200 px-4 py-2 text-gray-700 transition hover:bg-gray-300"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:opacity-50"
                        >
                            {processing ? 'Updating...' : 'Update Customer'}
                        </button>
                    </div>
                </form>
            </div>
        </AppSidebarLayout>
    );
}
