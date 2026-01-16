<?php
// app/Http/Requests/ShipmentRequest.php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ShipmentRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'shipment_no' => 'required|string|max:50',
            'supplier_id' => 'required|exists:suppliers,id',
            'pol_id' => 'required|exists:ports,id',
            'pod_id' => 'required|exists:ports,id',
            'pot_id' => 'nullable|exists:ports,id',
            
            'line_id' => 'nullable|exists:lines,id',
            'agent_id' => 'nullable|exists:agents,id',
            'vessel_id' => 'nullable|exists:vessels,id',
            'eta' => 'nullable|date',
            'etd' => 'nullable|date',
        ];
    }
}
