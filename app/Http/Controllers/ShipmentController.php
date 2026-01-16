<?php

namespace App\Http\Controllers;

use App\Models\Shipment;
use App\Models\Supplier;
use App\Models\Port;
use App\Models\Customer;
use App\Models\Line;
use App\Models\Agent;
use App\Models\Vessel;
use App\Http\Requests\ShipmentRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;

class ShipmentController extends Controller
{
    public function index(Request $request)
    {
        $query = Shipment::query()
            ->with(['supplier', 'pol', 'pod', 'pot', 'customer', 'line', 'agent', 'vessel']);

        if ($request->search) {
            $query->where('shipment_no', 'LIKE', "%{$request->search}%");
        }

        if ($request->sort) {
            $query->orderBy($request->sort, $request->direction ?? 'asc');
        }

        $shipments = $query->paginate(3)->withQueryString();

        return Inertia::render('Shipments/Index', [
            'shipments' => $shipments,
            'filters' => $request->only(['search', 'sort', 'direction']),
            'suppliers' => Supplier::all(['id', 'supplier_name_en as name']),
            'ports' => Port::all(['id', 'port_name_en']),
            'customers' => Customer::all(['id', 'customer_name_en as name']),
            'lines' => Line::all(['id', 'line_name_en as name']),
            'agents' => Agent::all(['id', 'agent_name_en as name']),
            'vessels' => Vessel::all(['id', 'vessel_name_en as name']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Shipments/Create', [
            'suppliers' => Supplier::all(['id', 'supplier_name_en']),
            'ports' => Port::all(['id', 'port_name_en']),
            
            'lines' => Line::all(['id', 'line_name_en']),
            'agents' => Agent::all(['id', 'agent_name_en']),
            'vessels' => Vessel::all(['id', 'vessel_name_en']),
        ]);
    }

    public function edit(Shipment $shipment)
    {
        return Inertia::render('Shipments/Edit', [
            'shipment' => $shipment,
            'suppliers' => Supplier::all(['id', 'supplier_name_en']),
            'ports' => Port::all(['id', 'port_name_en']),
            'customers' => Customer::all(['id', 'customer_name_en']),
            'lines' => Line::all(['id', 'line_name_en']),
            'agents' => Agent::all(['id', 'agent_name_en']),
            'vessels' => Vessel::all(['id', 'vessel_name_en']),
        ]);
    }


    public function store(ShipmentRequest $request)
    {
        Shipment::create($request->validated());
        return redirect()->route('shipments.index')->with('success', 'Shipment Created Successfully');
    }

    public function update(ShipmentRequest $request, Shipment $shipment)
    {
        $shipment->update($request->validated());
        return redirect()->route('shipments.index')->with('success', 'Shipment Updated Successfully');
    }

    public function destroy(Shipment $shipment)
    {
        $shipment->delete();
        return redirect()->route('shipments.index')->with('success', 'Shipment Deleted');
    }
}





/*
// app/Http/Controllers/ShipmentController.php
namespace App\Http\Controllers;

use App\Models\Shipment;
use App\Models\Supplier;
use App\Models\Port;
use App\Models\Customer;
use App\Models\Line;
use App\Models\Agent;
use App\Models\Vessel;
use App\Http\Requests\ShipmentRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;

class ShipmentController extends Controller
{

    public function index(Request $request)
    {
        $query = Shipment::query()
            ->with(['supplier', 'pol', 'pod', 'pot', 'customer', 'line', 'agent', 'vessel']);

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
            'suppliers' => Supplier::all(['id', 'supplier_name_en']),
            'ports' => Port::all(['id', 'port_name_en']),
            'customers' => Customer::all(['id', 'customer_name_en']),
            'lines' => Line::all(['id', 'line_name_en']),
            'agents' => Agent::all(['id', 'agent_name_en']),
            'vessels' => Vessel::all(['id', 'vessel_name_en']),
        ]);
    }
    public function create()
    {
        return Inertia::render('Shipments/Create', [
            'suppliers' => Supplier::all(['id', 'supplier_name_en']),
            'ports' => Port::all(['id', 'port_name_en']),
            'customers' => Customer::all(['id', 'customer_name_en']),
            'lines' => Line::all(['id', 'line_name_en']),
            'agents' => Agent::all(['id', 'agent_name_en']),
            'vessels' => Vessel::all(['id', 'vessel_name_en']),
        ]);
    }
    public function edit(Shipment $shipment)
    {
        return Inertia::render('Shipments/Edit', [
            'shipment' => $shipment,
            'suppliers' => Supplier::all(['id', 'supplier_name_en']),
            'ports' => Port::all(['id', 'port_name_en']),
            'customers' => Customer::all(['id', 'customer_name_en']),
            'lines' => Line::all(['id', 'line_name_en']),
            'agents' => Agent::all(['id', 'agent_name_en']),
            'vessels' => Vessel::all(['id', 'vessel_name_en']),
        ]);
    }
    public function show(Shipment $shipment)
    {
        return Inertia::render('Shipments/Show', [
            'shipment' => $shipment,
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


   ------------------------------------------
   -------------------------------------
   -------------------------------------

    public function index()
    {
        $shipments = Shipment::with(['pol', 'pod', 'pot', 'supplier', 'agent', 'vessel', 'line', 'createdBy', 'updatedBy'])->get();
        return Inertia::render('Shipments/Index', ['shipments' => $shipments]);
    }

    public function create()
    {
        $ports = Port::all();
        $suppliers = Supplier::all();
        $agents = Agent::all();
        $vessels = Vessel::all();
        $lines = Line::all();
        return Inertia::render('Shipments/Create', compact('ports', 'suppliers', 'agents', 'vessels', 'lines'));
    }

    public function store(ShipmentRequest $request)
    {
        $validatedData = $request->validated();
        $validatedData['created_by'] = auth()->id();
        Shipment::create($validatedData);
        return redirect()->route('shipments.index')->with('success', 'Shipment created successfully.');
    }   
    public function show(Shipment $shipment)
    {
        return Inertia::render('Shipments/Show', ['shipment' => $shipment]);
    }
    public function edit(Shipment $shipment)
    {
        $ports = Port::all();
        $suppliers = Supplier::all();
        $agents = Agent::all();
        $vessels = Vessel::all();
        $lines = Line::all();
        return Inertia::render('Shipments/Edit', compact('shipment', 'ports', 'suppliers', 'agents', 'vessels', 'lines'));
    }
    public function update(ShipmentRequest $request, Shipment $shipment)
    {
        $validatedData = $request->validated();
        $validatedData['updated_by'] = auth()->id();
        $shipment->update($validatedData);
        return redirect()->route('shipments.index')->with('success', 'Shipment updated successfully.');
    }
    public function destroy(Shipment $shipment)
    {
        $shipment->delete();
        return redirect()->route('shipments.index')->with('success', 'Shipment deleted successfully.');
    }
    public function search(Request $request)
    {
        $query = $request->input('query');
        $shipments = Shipment::where('shipment_no', 'like', "%$query%")
            ->orWhere('mbl_no', 'like', "%$query%")
            ->orWhere('file_no', 'like', "%$query%")
            ->get();
        return Inertia::render('Shipments/Index', ['shipments' => $shipments]);

    }
    public function filter(Request $request)
    {
        $filter = $request->input('filter');
        $shipments = Shipment::where('shipmentType', $filter)->get();
        return Inertia::render('Shipments/Index', ['shipments' => $shipments]);
    }
    public function sort(Request $request)
    {
        $sort = $request->input('sort');
        $shipments = Shipment::orderBy($sort, 'asc')->get();
        return Inertia::render('Shipments/Index', ['shipments' => $shipments]);
    }
    // Print
    public function print(Request $request)
    {
        $print = $request->input('print');
        $shipments = Shipment::all();
        return Inertia::render('Shipments/Index', ['shipments' => $shipments]);
    }
    // PDF
    public function pdf(Request $request)
    {
        $pdf = $request->input('pdf');
        $shipments = Shipment::all();
        return Inertia::render('Shipments/Index', ['shipments' => $shipments]);
    }
    // EXCEL
    public function excel(Request $request)
    {
        $excel = $request->input('excel');
        $shipments = Shipment::all();
        return Inertia::render('Shipments/Index', ['shipments' => $shipments]);
    }
        



*/


