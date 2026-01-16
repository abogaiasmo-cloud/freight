<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Container extends Model
{
    use HasFactory;

    protected $fillable = [
        'hbl_id',
        'container_number',
        'container_type',
        'container_volume',
        'container_weight',
        'goods_desc_ar',
        'goods_desc_en',
        'ets',
        'etd',
        'eta',
        'etr',
    ];



    public function houseBill()
    {
        return $this->belongsTo(HouseBill::class, 'hbl_id');
    }

}
