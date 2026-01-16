<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
Schema::create('containers', function (Blueprint $table) {
    $table->id();
    $table->unsignedBigInteger('hbl_id');
    $table->string('container_number');
    $table->string('container_type');
    $table->decimal('container_volume', 8, 2)->nullable();
    $table->decimal('container_weight', 8, 2)->nullable();
    $table->text('goods_desc_ar')->nullable();
    $table->text('goods_desc_en')->nullable();
    $table->date('ets')->nullable();
    $table->date('etd')->nullable();
    $table->date('eta')->nullable();
    $table->date('etr')->nullable();
    $table->timestamps();
    $table->foreign('hbl_id')
        ->references('hbl_id')
        ->on('house_bills')
        ->onDelete('cascade');
});


    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
