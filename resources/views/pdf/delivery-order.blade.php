<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Delivery Order</title>
    <style>
        body { font-family: DejaVu Sans; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #000; padding: 6px; }
    </style>
</head>
<body>
    <div >

        <h2 style="text-align:center">DELIVERY ORDER</h2>
        <p><strong>DO No:</strong> {{ $hbl->delivery_order }}</p>
        <p><strong>MBL:</strong> {{ $hbl->shipment->master_bill_no }}</p>
        <p><strong>HBL:</strong> {{ $hbl->house_bill_no }}</p>
        <p><strong>Customer:</strong> {{ $hbl->customer->customer_name_en }}</p>
        <h4>Containers</h4>
        <table>
            <thead>
                <tr>
                    <th>No</th>
                    <th>Container No</th>
                    <th>Type</th>
                    <th>Volume</th>
                    <th>Weight</th>
                </tr>
        </thead>
     <tbody>
        @foreach ($hbl->containers as $i => $c)
            <tr>
                <td>{{ $i + 1 }}</td>
                <td>{{ $c->container_number }}</td>
                <td>{{ $c->container_type }}</td>
                <td>{{ $c->container_volume }}</td>
                <td>{{ $c->container_weight }}</td>
            </tr>
        @endforeach
         </tbody>
        </table>
     <p style="margin-top:40px">
       Issued at: {{ now()->format('Y-m-d') }}
        </p>
        </div>
</body>
</html>
