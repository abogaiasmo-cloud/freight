<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Line;
use App\Http\Requests\StoreLineRequest;
use App\Http\Requests\UpdateLineRequest;

class LineController extends Controller
{

public function index(Request $request)
    {
        $lines = Line::query()
            ->when($request->search, function ($q) use ($request) {
                $q->where('line_name_en', 'like', "%{$request->search}%")
                    ->orWhere('line_name_ar', 'like', "%{$request->search}%")
                    ->orWhere('email', 'like', "%{$request->search}%")
                    ->orWhere('phone', 'like', "%{$request->search}%")
                    ->orWhere('address', 'like', "%{$request->search}%");
            })
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Lines/Index', [
            'lines' => $lines,
            'filters' => $request->only('search'),
        ]);
    }

public function create()
    {
        return Inertia::render('Lines/Create');
    }
    public function store(StoreLineRequest $request)
    {
        $request->validate([
            'line_name_ar' => 'required|string',
            'line_name_en' => 'required|string',
            'email' => 'required|email|unique:lines,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        Line::create($request->all());
        return redirect()->route('lines.index')->with('success', 'Line created successfully');
    }

    public function edit(Line $line)
    {
        return Inertia::render('Lines/Edit', ['line' => $line]);
    }
    public function update(UpdateLineRequest $request, Line $line)
    {
        $request->validate([
            'line_name_ar' => 'required|string',
            'line_name_en' => 'required|string',
            'email' => 'required|email|unique:lines,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        $line->update($request->all());
        return redirect()->route('lines.index')->with('success', 'Line updated successfully');
    }
    public function destroy(Line $line)
    {
        $line->delete();
        return redirect()->route('lines.index')->with('success', 'Line deleted successfully');
    }






    
    public function print(Request $request)
    {
        $print = $request->input('print');
        $lines = Line::all();
        return Inertia::render('Lines/Index', ['lines' => $lines]);
    }
    public function pdf(Request $request)
    {
        $pdf = $request->input('pdf');
        $lines = Line::all();
        return Inertia::render('Lines/Index', ['lines' => $lines]);
    }
    public function excel(Request $request)
    {
        $excel = $request->input('excel');
        $lines = Line::all();
        return Inertia::render('Lines/Index', ['lines' => $lines]);
    }


}   