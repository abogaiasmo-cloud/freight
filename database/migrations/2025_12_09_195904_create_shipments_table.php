<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('shipments', function (Blueprint $table) {
            $table->id();
            $table->string('shipmentType')->nullable();
            $table->string('shipment_no')->nullable();
            $table->string('file_no')->nullable();
            $table->string('mbl_no')->nullable();
            $table->date('etd')->nullable();
            $table->date('eta')->nullable();
            $table->integer('container_count')->nullable();
            $table->string('container_type')->nullable();
            $table->decimal('total_weight',15,2)->nullable();
            $table->decimal('total_volume',15,2)->nullable();
            $table->text('notes')->nullable();
            $table->unsignedBigInteger('pol_id')->nullable();
            $table->unsignedBigInteger('pod_id')->nullable();
            $table->unsignedBigInteger('pot_id')->nullable();
            $table->unsignedBigInteger('supplier_id')->nullable();  
            $table->unsignedBigInteger('agent_id')->nullable();
            $table->unsignedBigInteger('vessel_id')->nullable();
            $table->unsignedBigInteger('line_id')->nullable();  
            $table->foreign('supplier_id')->references('id')->on('suppliers');
            $table->foreign('pol_id')->references('id')->on('ports');
            $table->foreign('pod_id')->references('id')->on('ports');
            $table->foreign('pot_id')->references('id')->on('ports');
            $table->foreign('vessel_id')->references('id')->on('vessels');
            $table->foreign('line_id')->references('id')->on('lines');
            $table->foreign('agent_id')->references('id')->on('agents');
            $table->unsignedBigInteger('created_by')->nullable();
            $table->foreign('created_by')->references('id')->on('users');
            $table->unsignedBigInteger('updated_by')->nullable();
            $table->foreign('updated_by')->references('id')->on('users');
            $table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('shipments');
    }
};
