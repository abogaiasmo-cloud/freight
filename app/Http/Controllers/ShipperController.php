<?php

namespace App\Http\Controllers;

use App\Models\Shipper;
use App\Http\Requests\StoreShipperRequest;
use App\Http\Requests\UpdateShipperRequest;

class ShipperController extends Controller
{
 public function index()
{
    $search = request('search');

    $shippers = Shipper::query()
        ->when($search, function ($query, $search) {
            $query->where('shipper_name_en', 'like', "%{$search}%")
                  ->orWhere('shipper_name_ar', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
        })
        ->paginate(10)
        ->withQueryString();

    return inertia('Shippers/Index', [
        'shippers' => $shippers,
        'filters' => [
            'search' => $search,
        ],
    ]);
}

    
public function create()
    {
        return Inertia::render('Shippers/Create');
    }
    public function store(StoreShipperRequest $request)
    {
        $request->validate([
            'shipper_name_ar' => 'required|string',
            'shipper_name_en' => 'required|string',
            'email' => 'required|email|unique:shippers,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        Shipper::create($request->all());
        return redirect()->route('shippers.index')->with('success', 'Shipper created successfully');
    }
    public function edit(Shipper $shipper)
    {
        return Inertia::render('Shippers/Edit', ['shipper' => $shipper]);
    }
    public function update(UpdateShipperRequest $request, Shipper $shipper)
    {
        $request->validate([
            'shipper_name_ar' => 'required|string',
            'shipper_name_en' => 'required|string',
            'email' => 'required|email|unique:shippers,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        $shipper->update($request->all());
        return redirect()->route('shippers.index')->with('success', 'Shipper updated successfully');
    }
    public function destroy(Shipper $shipper)
    {
        $shipper->delete();
        return redirect()->route('shippers.index')->with('success', 'Chipper deleted successfully');
    }






    
    public function print(Request $request)
    {
        $print = $request->input('print');
        $shippers = Shipper::all();
        return Inertia::render('Shippers/Index', ['shippers' => $shippers]);
    }
    public function pdf(Request $request)
    {
        $pdf = $request->input('pdf');
        $shippers = Shipper::all();
        return Inertia::render('Shippers/Index', ['shippers' => $shippers]);
    }
    public function excel(Request $request)
    {
        $excel = $request->input('excel');
        $shippers = Shipper::all();
        return Inertia::render('Shippers/Index', ['shippers' => $shippers]);
    }


}   