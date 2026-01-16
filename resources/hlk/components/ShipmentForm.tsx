import * as shipmentsRoutes from '@/routes/shipments/index';
import { router } from '@inertiajs/react';
import React, { useState } from 'react';

interface Props {
    data?: any;
    suppliers: any[];
    ports: any[];

    lines: any[];
    agents: any[];
    vessels: any[];
    onSuccess?: () => void;
}

export default function ShipmentForm({
    data,
    suppliers,
    ports,

    lines,
    agents,
    vessels,
    onSuccess,
}: Props) {
    const [form, setForm] = useState({
        shipment_no: data?.shipment_no || '',
        supplier_id: data?.supplier_id || '',
        pol_id: data?.pol_id || '',
        pod_id: data?.pod_id || '',
        pot_id: data?.pot_id || '',

        line_id: data?.line_id || '',
        agent_id: data?.agent_id || '',
        vessel_id: data?.vessel_id || '',
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const isEdit = Boolean(data?.id);
        const url = isEdit
            ? shipmentsRoutes.update.url({ shipment: data.id })
            : shipmentsRoutes.store.url();
        const method = isEdit ? 'put' : 'post';

        router[method](url, form, {
            onSuccess: () => {
                if (onSuccess) onSuccess();
            },
        });
    };

    const inputClass =
        'w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500';

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="mb-1 block font-semibold">Shipment No</label>
                <input
                    type="text"
                    name="shipment_no"
                    value={form.shipment_no}
                    onChange={handleChange}
                    className={inputClass}
                    required
                />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                    <label className="mb-1 block font-semibold">Supplier</label>
                    <select
                        name="supplier_id"
                        value={form.supplier_id}
                        onChange={handleChange}
                        className={inputClass}
                        required
                    >
                        <option value="">Select Supplier</option>
                        {suppliers.map((s) => (
                            <option key={s.id} value={s.id}>
                                {s.supplier_name_en}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1 block font-semibold">
                        Port of Loading (POL)
                    </label>
                    <select
                        name="pol_id"
                        value={form.pol_id}
                        onChange={handleChange}
                        className={inputClass}
                        required
                    >
                        <option value="">Select POL</option>
                        {ports.map((port) => (
                            <option key={port.id} value={port.id}>
                                {port.port_name_en}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1 block font-semibold">
                        Port of Discharge (POD)
                    </label>
                    <select
                        name="pod_id"
                        value={form.pod_id}
                        onChange={handleChange}
                        className={inputClass}
                        required
                    >
                        <option value="">Select POD</option>
                        {ports.map((port) => (
                            <option key={port.id} value={port.id}>
                                {port.port_name_en}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1 block font-semibold">
                        Port of Transit (POT)
                    </label>
                    <select
                        name="pot_id"
                        value={form.pot_id}
                        onChange={handleChange}
                        className={inputClass}
                    >
                        <option value="">Select POT</option>
                        {ports.map((port) => (
                            <option key={port.id} value={port.id}>
                                {port.port_name_en}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                    <label className="mb-1 block font-semibold">Line</label>
                    <select
                        name="line_id"
                        value={form.line_id}
                        onChange={handleChange}
                        className={inputClass}
                    >
                        <option value="">Select Line</option>
                        {lines.map((l) => (
                            <option key={l.id} value={l.id}>
                                {l.line_name_en}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1 block font-semibold">Agent</label>
                    <select
                        name="agent_id"
                        value={form.agent_id}
                        onChange={handleChange}
                        className={inputClass}
                    >
                        <option value="">Select Agent</option>
                        {agents.map((a) => (
                            <option key={a.id} value={a.id}>
                                {a.agent_name_en}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-1 block font-semibold">Vessel</label>
                    <select
                        name="vessel_id"
                        value={form.vessel_id}
                        onChange={handleChange}
                        className={inputClass}
                    >
                        <option value="">Select Vessel</option>
                        {vessels.map((v) => (
                            <option key={v.id} value={v.id}>
                                {v.vessel_name_en}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <button
                type="submit"
                className="rounded-lg bg-blue-500 px-6 py-2 font-semibold text-white hover:bg-blue-600"
            >
                {data ? 'Update Shipment' : 'Create Shipment'}
            </button>
        </form>
    );
}

/*
import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import * as shipmentsRoutes from '@/routes/shipments/index';

interface Props {
  data?: any;
  suppliers: any[];
  ports: any[];
  customers: any[];
  lines: any[];
  agents: any[];
  vessels: any[];
  onSuccess?: () => void;
}

export default function ShipmentForm({
  data,
  suppliers,
  ports,
  customers,
  lines,
  agents,
  vessels,
  onSuccess,
}: Props) {
  const [form, setForm] = useState({
    shipment_no: data?.shipment_no || '',
    supplier_id: data?.supplier_id || '',
    supplier_name_en: data?.supplier_name_en || '',
     pol_id: data?.pol_id || "",
    pod_id: data?.pod_id || "",
    pot_id: data?.pot_id || "",
    customer_id: data?.customer_id || '',
    line_id: data?.line_id || '',
    agent_id: data?.agent_id || '',
    vessel_id: data?.vessel_id || '',
  });

 const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isEdit = Boolean(data?.id);
    const url = isEdit
      ? shipmentsRoutes.update.url({ shipment: data.id })
      : shipmentsRoutes.store.url();
    const method = isEdit ? 'put' : 'post';

    router[method](url, form, {
      onSuccess: () => {
        if (onSuccess) onSuccess();
      },
    });
  };

  const inputClass = 'w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-semibold mb-1">Shipment No</label>
        <input
          type="text"
          name="shipment_no"
          value={form.shipment_no}
          onChange={handleChange}
          className={inputClass}
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block font-semibold mb-1">Supplier</label>
          <select name="supplier_id" value={form.supplier_id} onChange={handleChange} className={inputClass} required>
            <option value="">Select Supplier</option>
            {suppliers.map((s) => <option key={s.id} value={s.id}>{s.supplier_name_en}</option>)}
          </select>
        </div>

<div className="mb-4">
  <label className="block font-semibold mb-1">Port of Loading (POL)</label>

  <select
    name="pol_id"
    value={form.pol_id}
    onChange={handleChange}
    className={inputClass}
    required
  >
    <option value="">Select POL</option>

    {ports.map((port) => (
      <option key={port.id} value={port.id}>
        {port.port_name_en}
      </option>
    ))}
  </select>
</div>


<div className="mb-4">
  <label className="block font-semibold mb-1">Port of Discharge (POD)</label>

  <select
    name="pod_id"
    value={form.pod_id}
    onChange={handleChange}
    className={inputClass}
    required
  >
    <option value="">Select POD</option>

    {ports.map((port) => (
      <option key={port.id} value={port.id}>
        {port.port_name_en}
      </option>
    ))}
  </select>
</div>


<div className="mb-4">
  <label className="block font-semibold mb-1">Port of Transit (POT)</label>

  <select
    name="pot_id"
    value={form.pot_id}
    onChange={handleChange}
    className={inputClass}
  >
    <option value="">Select POT</option>

    {ports.map((port) => (
      <option key={port.id} value={port.id}>
        {port.port_name_en}
      </option>
    ))}
  </select>
</div>


        <div>
          <label className="block font-semibold mb-1">Customer</label>
          <select name="customer_id" value={form.customer_id} onChange={handleChange} className={inputClass} required>
            <option value="">Select Customer</option>
            {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block font-semibold mb-1">Line</label>
          <select name="line_id" value={form.line_id} onChange={handleChange} className={inputClass}>
            <option value="">Select Line</option>
            {lines.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1">Agent</label>
          <select name="agent_id" value={form.agent_id} onChange={handleChange} className={inputClass}>
            <option value="">Select Agent</option>
            {agents.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1">Vessel</label>
          <select name="vessel_id" value={form.vessel_id} onChange={handleChange} className={inputClass}>
            <option value="">Select Vessel</option>
            {vessels.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>
        </div>
      </div>

      <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold">
        {data ? 'Update Shipment' : 'Create Shipment'}
      </button>
    </form>
  );
}






----------------------------------------------------
---------------------------------------
---------------------------------------------------













        <div class="mb-3">
            <label class="form-label">المورد</label>
            <select name="supplier_id" class="form-control" required>
                <option value="">اختر المورد</option>
                @foreach($suppliers as $supplier)
                    <option value="{{ $supplier->supplier_id }}">{{ $supplier->supplier_name_en }}</option>
                @endforeach
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label">ميناء التحميل</label>
            <select name="loading_port_id" class="form-control" required>
                <option value="">اختر ميناء التحميل</option>
                @foreach($ports as $port)
                    <option value="{{ $port->port_id }}">{{ $port->port_name_en }}</option>
                @endforeach
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label">ميناء العبور</label>
            <select name="transit_port_id" class="form-control">
                <option value="">اختر ميناء العبور (اختياري)</option>
                @foreach($ports as $port)
                    <option value="{{ $port->port_id }}">{{ $port->port_name_en }}</option>
                @endforeach
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label">ميناء الوصول</label>
            <select name="arrival_port_id" class="form-control" required>
                <option value="">اختر ميناء الوصول</option>
                @foreach($ports as $port)
                    <option value="{{ $port->port_id }}">{{ $port->port_name_en }}</option>
                @endforeach
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label">اسم السفينة</label>
            <select name="vessel_id" class="form-control" required>
                <option value="">اختر السفينة</option>
                @foreach($vessels as $vessel)
                    <option value="{{ $vessel->vessel_id }}">{{ $vessel->vessel_name_en }}</option>
                @endforeach
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label">الوكيل</label>
            <select name="agent_id" class="form-control" required>
                <option value="">اختر الوكيل</option>
                @foreach($agents as $agent)
                    <option value="{{ $agent->agent_id }}">{{ $agent->agent_name_en }}</option>
                @endforeach
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label">خط الشحن</label>
            <select name="line_id" class="form-control" required>
                <option value="">اختر خط الشحن</option>
                @foreach($lines as $line)
                    <option value="{{ $line->line_id }}">{{ $line->line_name_en }}</option>
                @endforeach
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label">العميل</label>
            <select name="client_id" class="form-control" required>
                <option value="">اختر العميل</option>
                @foreach($clients as $client)
                    <option value="{{ $client->client_id }}">{{ $client->client_name_en }}</option>
                @endforeach
            </select>
        </div>

        <div class="mb-3">
            <label class="form-label">تاريخ الوصول المتوقع</label>
            <input type="date" name="expected_arrival_date" class="form-control" required>
        </div>

        <div class="mb-3">
            <label class="form-label">رقم بوليصة الشحن</label>
            <input type="text" name="master_bill_no" class="form-control" required>
        </div>

        <button type="submit" class="btn btn-success">حفظ الشحنة</button>
        <a href="{{ route('shipments.index') }}" class="btn btn-secondary">إلغاء</a>
    </form>
@endsection
*/
