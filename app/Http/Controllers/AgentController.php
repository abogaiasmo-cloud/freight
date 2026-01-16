<?php

namespace App\Http\Controllers;
use Inertia\Inertia;
use App\Models\Agent;
use App\Http\Requests\StoreAgentRequest;
use App\Http\Requests\UpdateAgentRequest;

class AgentController extends Controller
{
public function index()
{
    $search = request('search');

    $agents = Agent::query()
        ->when($search, function ($query, $search) {
            $query->where('agent_name_en', 'like', "%{$search}%")
                  ->orWhere('agent_name_ar', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
        })
        ->paginate(10)
        ->withQueryString();

    return inertia('Agents/Index', [
        'agents' => $agents,
        'filters' => [
            'search' => $search,
        ],
    ]);
}

    public function create()
    {
        return Inertia::render('Agents/Create');
    }
    public function store(StoreAgentRequest $request)
    {
        $request->validate([
            'agent_name_ar' => 'required|string',
            'agent_name_en' => 'required|string',
            'email' => 'required|email|unique:agents,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        Agent::create($request->all());
        return redirect()->route('agents.index')->with('success', 'Agent created successfully');
    }

    public function edit(Agent $agent)
    {
        return Inertia::render('Agents/Edit', ['agent' => $agent]);
    }
    public function update(UpdateAgentRequest $request, Agent $agent)
    {
        $request->validate([
            'agent_name_ar' => 'required|string',
            'agent_name_en' => 'required|string',
            'email' => 'required|email|unique:agents,email,',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
        ]);
        $agent->update($request->all());
        return redirect()->route('agents.index')->with('success', 'Agent updated successfully');
    }
    public function destroy(Agent $agent)
    {
        $agent->delete();
        return redirect()->route('agents.index')->with('success', 'Agent deleted successfully');
    }


}
  