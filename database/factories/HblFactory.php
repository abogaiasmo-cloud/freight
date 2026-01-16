<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Hbls>
 */
class HblFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            /*
            'hbl_no' => $this->faker->unique()->randomNumber(6),
            'eta' => $this->faker->date(),
            'container_count' => $this->faker->randomNumber(2),
            'container_no' => $this->faker->unique()->randomNumber(6),
            'container_weight' => $this->faker->randomNumber(3),
            'container_volume' => $this->faker->randomNumber(3),
            'container_size' => $this->faker->randomElement(['20', '40']),
            'container_type' => $this->faker->randomElement(['DRY', 'REEFER']),
            'total_weight' => $this->faker->randomNumber(3),
            'total_volume' => $this->faker->randomNumber(3),
            'goods_desc_ar' => $this->faker->text(),
            'goods_desc_en' => $this->faker->text(),
            'customer_id' => $this->faker->randomNumber(2),
            'supplier_id' => $this->faker->randomNumber(2),
            'shipper_id' => $this->faker->randomNumber(2),
            'notes' => $this->faker->text(),
            'delivery_order_no' => $this->faker->unique()->randomNumber(6),
            'status' => $this->faker->randomElement(['PENDING', 'SHIPPED', 'DELIVERED']),
            'created_by' => $this->faker->randomNumber(2),
            'updated_by' => $this->faker->randomNumber(2),  
            'shipment_id' => $this->faker->randomNumber(2),
            'created_at' => $this->faker->dateTime(),
            'updated_at' => $this->faker->dateTime(),
            */
        ];
    }
}