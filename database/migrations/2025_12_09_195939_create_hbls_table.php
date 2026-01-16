<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('hbl', function (Blueprint $table) {
            $table->id('hbl_id');
            $table->foreignId('shipment_id')->constrained('shipments')->cascadeOnDelete();
            $table->foreignId('customer_id')->constrained('customers');
            $table->foreignId('shipper_id')->constrained('shippers');
            $table->string('house_bill_no');
            $table->string('delivery_order')->nullable()->unique();
            $table->timestamp('confirmed_at')->nullable();// يصدر لاحقًا
            $table->string('status')->default('draft'); 
            $table->text('goods_desc_ar')->nullable();
            $table->text('goods_desc_en')->nullable();
            $table->unsignedBigInteger('created_by')->nullable();
            $table->foreign('created_by')->references('id')->on('users');
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->foreign('updated_by')->references('id')->on('users');
            $table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('hbl');
    }
};
