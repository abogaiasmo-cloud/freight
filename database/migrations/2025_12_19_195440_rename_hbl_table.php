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
        // الطريقة الصحيحة: تغيير الاسم إذا كان الجدول موجوداً
        if (Schema::hasTable('hbl')) {
            Schema::rename('hbl', 'house_bills');
        } else {
            // أو إنشاء الجدول بالاسم الجديد
            Schema::create('house_bills', function (Blueprint $table) {
            $table->id('hbl_id');
            $table->foreignId('shipment_id')->constrained('shipments')->cascadeOnDelete();
            $table->foreignId('customer_id')->constrained('customers');
            $table->foreignId('shipper_id')->constrained('shippers');
            $table->string('house_bill_no');
            $table->string('delivery_order')->nullable()->unique();
            $table->timestamp('confirmed_at')->nullable();// يصدر لاحقًا            $table->string('status')->default('draft'); 

            $table->unsignedBigInteger('created_by')->nullable();
            $table->foreign('created_by')->references('id')->on('users');
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->foreign('updated_by')->references('id')->on('users');
            $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('house_bills');

    }
};
