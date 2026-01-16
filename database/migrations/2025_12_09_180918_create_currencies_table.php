<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('currencies', function (Blueprint $table) {
            $table->id();
            $table->string('currency_code');
             $table->string('currency_name');
            $table->decimal('exchange_rate', 15, 6);
            $table->date('date');
            $table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('currencies');
    }
};
