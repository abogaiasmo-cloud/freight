<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\AccountController;
use App\Http\Controllers\ShipmentController;
use App\Http\Controllers\HouseBillController;
use App\Http\Controllers\PortController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\SupplierController;
use App\Http\Controllers\ShipperController;
use App\Http\Controllers\LineController;
use App\Http\Controllers\AgentController;
use App\Http\Controllers\VesselController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    // routes/web.php
Route::resource('accounts', AccountController::class);
Route::resource('shipments', ShipmentController::class);
route::resource('hbls', HouseBillController::class);
route::resource('ports', PortController::class);
route::resource('customers', CustomerController::class);
route::resource('suppliers', SupplierController::class);
route::resource('shippers', ShipperController::class);
route::resource('lines', LineController::class);
route::resource('agents', AgentController::class);
route::resource('vessels', VesselController::class); 
Route::get('/shipments/{shipment}/hbls', [HouseBillController::class, 'index'])
        ->name('shipments.hbls.index');

Route::get(
    '/shipments/{shipment}/hbls/create',
    [HouseBillController::class, 'create']
)->name('hbls.create');

Route::post(
    '/shipments/{shipment}/hbls',
    [HouseBillController::class, 'store']
)->name('hbls.store');


Route::post(
    '/hbls/{hbl}/confirm',
    [HouseBillController::class, 'confirm']
)->name('hbls.confirm');

Route::get(
    '/hbls/{hbl}/do/print',
    [HouseBillController::class, 'printDo']
)->name('hbls.do.print');

Route::get(
    '/hbls/{hbl}',
    [HouseBillController::class, 'show']
)->name('hbls.show');


Route::post('/hbls/{hbl}/containers', [ContainerController::class, 'store'])
    ->name('containers.store');

Route::put('/containers/{container}', [ContainerController::class, 'update'])
    ->name('containers.update');

Route::delete('/containers/{container}', [ContainerController::class, 'destroy'])
    ->name('containers.destroy');

});



require __DIR__.'/settings.php';
