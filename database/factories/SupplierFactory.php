<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Suppliers>
 */
class SupplierFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
     public function definition()
{
    return [
        'supplier_name_ar' => $this->faker->company,
        'supplier_name_en' => $this->faker->company,
        'email' => $this->faker->unique()->safeEmail,
        'phone' => $this->faker->phoneNumber,
        'address' => $this->faker->address,
        'created_at' => $this->faker->dateTime(),
        'updated_at' => $this->faker->dateTime(),
    ];
}

}
