<?php

namespace App\Http\Controllers;

use App\Models\Shipment;
use App\Models\Customer;
use App\Models\HouseBill;
use App\Models\Shipper;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Barryvdh\DomPDF\Facade\Pdf;
use SimpleSoftwareIO\QrCode\Facades\QrCode;



class HouseBillController extends Controller
{
    public function index(Shipment $shipment)
    {
        return Inertia::render('HouseBills/Index', [
            'shipment' => $shipment,
            'houseBills' => $shipment->houseBills()
                ->with(['customer', 'shipper'])
                ->paginate(10),
        ]);
    }

////////////



public function create(Shipment $shipment)
    {
        return inertia('HouseBills/Create', [
            'shipment'  => $shipment,
            'customers' => Customer::select('id', 'customer_name_en')->get(),
            'shippers'  => Shipper::select('id', 'shipper_name_en')->get(),
        ]);
    }

    public function store(Request $request, Shipment $shipment)
    {
        $validated = $request->validate([
            'shipment_id' => 'required|exists:shipments,id',
            'customer_id' => 'required|exists:customers,id',
            'shipper_id'  => 'required|exists:shippers,id',
            'house_bill_no' => 'required|string|max:255',
            'containers' => 'required|array|min:1',
            'containers.*.container_number' => 'required|string',
            'containers.*.container_type'   => 'required|string',
            'containers.*.container_volume' => 'nullable|numeric',
            'containers.*.container_weight' => 'nullable|numeric',
        ]);

        DB::transaction(function () use ($validated, $shipment) {

            $hbl = HouseBill::create([
            'shipment_id'   => $validated['shipment_id'],
            'customer_id'   => $validated['customer_id'],
            'shipper_id'    => $validated['shipper_id'],
            'house_bill_no' => $validated['house_bill_no'],
            'delivery_order'=> null, // لا يصدر الآن
            'status'        => 'draft',
        ]);

        $hbl->containers()->createMany($validated['containers']);
    });

    return Inertia::render('HouseBills/Index')
        ->with('success', 'HBL created successfully');
    }
///////////////////
public function confirm(HouseBill $hbl)
{
    if ($hbl->delivery_order) {
        abort(403, 'HBL already confirmed');
    }

    DB::transaction(function () use ($hbl) {

        // قفل الصف لمنع التكرار
        $hbl->lockForUpdate();

        if ($hbl->delivery_order) {
            throw new \Exception('Already confirmed');
        }

        $yearFull = now()->year;   // 2025
        $yearShort = now()->format('y'); // 25

        // آخر تسلسل لهذه السنة
        $lastSequence = HouseBill::whereYear('confirmed_at', $yearFull)
            ->whereNotNull('delivery_order')
            ->selectRaw("MAX(CAST(SUBSTRING(delivery_order, -4) AS UNSIGNED)) as max_seq")
            ->value('max_seq');

        $nextSequence = ($lastSequence ?? 0) + 1;

        $deliveryOrder = sprintf(
            'RS-%s-%04d',
            $yearShort,
            $nextSequence
        );

        $hbl->update([
            'delivery_order' => $deliveryOrder,
            'confirmed_at'   => now(),
            'status'         => 'confirmed',
        ]);
    });

    return redirect()->back()->with('success', 'HBL confirmed successfully');
}
/////////////////////



public function printDo(HouseBill $hbl)
{
    if (!$hbl->delivery_order) {
        abort(403, 'Delivery Order not confirmed yet');
    }

    $hbl->load([
        'shipment',
        'customer',
        'shipper',
        'containers'
    ]);

    $pdf = Pdf::loadView('pdf.delivery-order', [
        'hbl' => $hbl
    ])->setPaper('A4');

    return response($pdf->output(), 200)
        ->header('Content-Type', 'application/pdf')
        ->header(
            'Content-Disposition',
            'inline; filename="DO-' . $hbl->delivery_order . '.pdf"'
        );
    }

}

/*
///////////////////////////////////////

       ->header(
    'Content-Disposition',
    'attachment; filename="DO-' . $hbl->delivery_order . '.pdf"'
)


public function printDo(HouseBill $hbl)
{
    if (!$hbl->delivery_order) {
        abort(403, 'Delivery Order not confirmed yet');
    }

    $hbl->load([
        'shipment',
        'customer',
        'shipper',
        'containers'
    ]);

    $pdf = Pdf::loadView('pdf.delivery-order', [
        'hbl' => $hbl
    ]);

    return $pdf->stream(
        'DO-' . $hbl->delivery_order . '.pdf'
    );
}

public function show(HouseBill $hbl)
{
    $hbl->load([
        'shipment',
        'customer',
        'shipper',
        'containers'
    ]);

    return inertia('HouseBills/Show', [
        'hbl' => $hbl
    ]);
    */












   /////////////////////////////////////
/*
    private function generateDeliveryOrder(): string
{
    $year = now()->format('y');

    $last = HouseBill::whereYear('created_at', now()->year)
        ->latest('hbl_id')
        ->first();

    $next = $last ? intval(substr($last->delivery_order, -4)) + 1 : 1;

    return 'RS-' . $year . '-' . str_pad($next, 4, '0', STR_PAD_LEFT);
}
    */

