<?php

namespace App\Models;
use App\Models\Shipment;
use App\Models\Customer;
use App\Models\Supplier;
use App\Models\Shipper;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class HouseBill extends Model
{
    protected $primaryKey = 'hbl_id';

    protected $fillable = [
        'shipment_id',
        'customer_id',
        'shipper_id',
        'house_bill_no',
        'delivery_order',
        'confirmed_at',
    ];


    protected $casts = [
        'confirmed_at' => 'datetime',
    ];

    public function isConfirmed(): bool
    {
        return !is_null($this->confirmed_at);
    }


    public function shipment()
    {
        return $this->belongsTo(Shipment::class);
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function shipper()
    {
        return $this->belongsTo(Shipper::class);
    }

public function containers()
{
    return $this->hasMany(Container::class, 'hbl_id');
}

}
