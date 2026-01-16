<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Line extends Model
{
    /** @use HasFactory<\Database\Factories\LineFactory> */
    use HasFactory;
    protected $fillable = [
        'line_name_ar',
        'line_name_en',
        'address',
        'email',
        'phone',
    ];
    
}
