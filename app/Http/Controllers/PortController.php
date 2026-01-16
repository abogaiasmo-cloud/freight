<?php

namespace App\Http\Controllers;

use App\Models\Port;
use Illuminate\Http\Request;
use App\Http\Requests\StorePortRequest;
use App\Http\Requests\UpdatePortRequest;
use Inertia\Inertia;


class PortController extends Controller
{


        public function index()
        {
        $ports = Port::paginate(10);
        return Inertia::render('Ports/Index', [
            'ports' => $ports
        ]);

    }

    public function create()
    {
        return Inertia::render('Ports/Create');
    }

    public function store(StorePortRequest $request)
    {
        $request->validate([
            'port_name_en' => 'required|string',
            'port_name_ar' => 'required|string',
            'country' => 'required|string',
        ]);

        Port::create($request->all());

        return redirect()->route('ports.index')->with('success', 'Port created successfully');
    }


    public function edit(Port $port)
    {
        return Inertia::render('Ports/Edit', ['port' => $port]);
    }

    public function update(UpdatePortRequest $request, Port $port)
    {
        $port->update($request->validated());
        return redirect()->route('ports.index')->with('success', 'Port updated successfully.');
    }

    public function destroy(Port $port)
    {
        $port->delete();
        return redirect()->route('ports.index')->with('success', 'Port deleted successfully.');
    }
}   