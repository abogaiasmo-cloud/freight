<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Shipper extends Model
{
    /** @use HasFactory<\Database\Factories\ShipperFactory> */
    use HasFactory;
    protected $fillable = [
        'shipper_name_ar',
        'shipper_name_en',
        'address',
        'email',
        'phone',
    ];
}
        