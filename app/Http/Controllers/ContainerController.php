<?php
    namespace App\Http\Controllers;

use App\Models\Container;
use App\Models\HouseBill;
use Illuminate\Http\Request;

class ContainerController extends Controller
{
    public function store(Request $request, HouseBill $hbl)
    {
        $data = $request->validate([
            'container_number' => 'required|string',
            'container_type' => 'required|string',
            'container_volume' => 'nullable|numeric',
            'container_weight' => 'nullable|numeric',
        ]);

        $hbl->containers()->create($data);

        return back()->with('success', 'Container added');
    }

    public function update(Request $request, Container $container)
    {
        $data = $request->validate([
            'container_number' => 'required|string',
            'container_type' => 'required|string',
            'container_volume' => 'nullable|numeric',
            'container_weight' => 'nullable|numeric',
        ]);

        $container->update($data);

        return back()->with('success', 'Container updated');
    }

    public function destroy(Container $container)
    {
        $container->delete();
        return back()->with('success', 'Container deleted');
    }
}

