<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
class Shipment extends Model
{
    use HasFactory;

    protected $fillable = [
        'shipmentType',
        'shipment_no',
        'file_no',
        'mbl_no',
        'etd',
        'eta',
        'container_count',
        'container_type',
        'total_weight',
        'total_volume',
        'notes',
        'pol_id',
        'pod_id',
        'pot_id',
        'supplier_id',
        
        'agent_id',
        'vessel_id',
        'line_id',
        'created_by',
        'updated_by',
    ];

    /** العلاقات */
   public function agent(): BelongsTo
{
    return $this->belongsTo(Agent::class);
}

public function customer(): BelongsTo
{
    return $this->belongsTo(Customer::class);
}

public function supplier(): BelongsTo
{
    return $this->belongsTo(Supplier::class);
}

public function vessel(): BelongsTo
{
    return $this->belongsTo(Vessel::class);
}

public function line(): BelongsTo
{
    return $this->belongsTo(Line::class);
}

public function pol(): BelongsTo
{
    return $this->belongsTo(Port::class, 'pol_id');
}

public function pod(): BelongsTo
{
    return $this->belongsTo(Port::class, 'pod_id');
}

public function pot(): BelongsTo
{
    return $this->belongsTo(Port::class, 'pot_id');
}

public function houseBills()
{
    return $this->hasMany(HouseBill::class);
}

}




/*
{
    public function index(Request $request)
    {
        $query = Shipment::query()
            ->with(['supplier', 'port', 'client']);

        if ($request->search) {
            $query->where('shipment_no', 'LIKE', "%{$request->search}%");
        }

        if ($request->sort) {
            $query->orderBy($request->sort, $request->direction ?? 'asc');
        }

        $shipments = $query->paginate(10)->withQueryString();

        return Inertia::render('Shipments/Index', [
            'shipments' => $shipments,
            'filters' => $request->only(['search', 'sort', 'direction']),
            'suppliers' => Supplier::all(['id', 'name']),
            'ports' => Port::all(['id', 'name']),
            'customers' => Customer::all(['id', 'name']),
            'lines' => Line::all(['id', 'name']),
            'agents' => Agent::all(['id', 'name']),
            'vessels' => Vessel::all(['id', 'name']),
        ]);
    }

    public function store(ShipmentRequest $request)
    {
        Shipment::create($request->validated());

        return redirect()->back()->with('success', 'Shipment Created Successfully');
    }

    public function update(ShipmentRequest $request, Shipment $shipment)
    {
        $shipment->update($request->validated());

        return redirect()->back()->with('success', 'Shipment Updated Successfully');
    }

    public function destroy(Shipment $shipment)
    {
        $shipment->delete();

        return redirect()->back()->with('success', 'Shipment Deleted');
    }
}
    */
