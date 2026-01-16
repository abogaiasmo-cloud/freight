<?php

namespace App\Http\Controllers;

use App\Models\Vessel;
use App\Http\Requests\StoreVesselRequest;
use App\Http\Requests\UpdateVesselRequest;

class VesselController extends Controller
{
public function index()
{
    $search = request('search');

    $vessels = Vessel::query()
        ->when($search, function ($query, $search) {
            $query->where('vessel_name_en', 'like', "%{$search}%")
                  ->orWhere('vessel_name_ar', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
        })
        ->paginate(10)
        ->withQueryString();

    return inertia('Vessels/Index', [
        'vessels' => $vessels,
        'filters' => [
            'search' => $search,
        ],
    ]);
}

    public function create()
    {
        return Inertia::render('Vessels/Create');
    }
    public function store(StoreVesselRequest $request)
    {
        $request->validate([
            'vessel_name_ar' => 'required|string',
            'vessel_name_en' => 'required|string',
            'email' => 'required|email|unique:vessels,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        Vessel::create($request->all());
        return redirect()->route('vessels.index')->with('success', 'Vessel created successfully');
    }

    public function edit(Vessel $vessel)
    {
        return Inertia::render('Vessels/Edit', ['vessel' => $vessel]);
    }
    public function update(UpdateVesselRequest $request, Vessel $vessel)
    {
        $request->validate([
            'vessel_name_ar' => 'required|string',
            'vessel_name_en' => 'required|string',
            'email' => 'required|email|unique:vessels,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        $vessel->update($request->all());
        return redirect()->route('vessels.index')->with('success', 'Vessel updated successfully');
    }
    public function destroy(Vessel $vessel)
    {
        $vessel->delete();
        return redirect()->route('vessels.index')->with('success', 'Vessel deleted successfully');
    }

    public function print(Request $request)
    {
        $print = $request->input('print');
        $vessels = Vessel::all();
        return Inertia::render('Vessels/Index', ['vessels' => $vessels]);
    }
    public function pdf(Request $request)
    {
        $pdf = $request->input('pdf');
        $vessels = Vessel::all();
        return Inertia::render('Vessels/Index', ['vessels' => $vessels]);
    }
    public function excel(Request $request)
    {
        $excel = $request->input('excel');
        $vessels = Vessel::all();
        return Inertia::render('Vessels/Index', ['vessels' => $vessels]);
    }

}
  