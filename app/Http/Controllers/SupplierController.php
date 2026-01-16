<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Supplier;
use App\Http\Requests\StoreSupplierRequest;
use App\Http\Requests\UpdateSupplierRequest;

class SupplierController extends Controller
{
    
  public function index()
{
    $search = request('search');

    $suppliers = Supplier::query()
        ->when($search, function ($query, $search) {
            $query->where('supplier_name_en', 'like', "%{$search}%")
                  ->orWhere('supplier_name_ar', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
        })
        ->paginate(10)
        ->withQueryString();

    return inertia('Suppliers/Index', [
        'suppliers' => $suppliers,
        'filters' => [
            'search' => $search,
        ],
    ]);
}

    
public function create()
    {
        return Inertia::render('Suppliers/Create');
    }
    public function store(StoreSupplierRequest $request)
    {
        $request->validate([
            'supplier_name_ar' => 'required|string',
            'supplier_name_en' => 'required|string',
            'email' => 'required|email|unique:suppliers,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        Supplier::create($request->all());
        return redirect()->route('suppliers.index')->with('success', 'Supplier created successfully');
    }
    public function edit(Supplier $supplier)
    {
        return Inertia::render('Suppliers/Edit', ['supplier' => $supplier]);
    }
    public function update(UpdateSupplierRequest $request, Supplier $supplier)
    {
        $request->validate([
            'supplier_name_ar' => 'required|string',
            'supplier_name_en' => 'required|string',
            'email' => 'required|email|unique:suppliers,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        $supplier->update($request->all());
        return redirect()->route('suppliers.index')->with('success', 'Supplier updated successfully');
    }
    public function destroy(Supplier $supplier)
    {
        $supplier->delete();
        return redirect()->route('suppliers.index')->with('success', 'Cupplier deleted successfully');
    }






    
    public function print(Request $request)
    {
        $print = $request->input('print');
        $suppliers = Supplier::all();
        return Inertia::render('Suppliers/Index', ['suppliers' => $suppliers]);
    }
    public function pdf(Request $request)
    {
        $pdf = $request->input('pdf');
        $suppliers = Supplier::all();
        return Inertia::render('Suppliers/Index', ['suppliers' => $suppliers]);
    }
    public function excel(Request $request)
    {
        $excel = $request->input('excel');
        $suppliers = Supplier::all();
        return Inertia::render('Suppliers/Index', ['suppliers' => $suppliers]);
    }


}   