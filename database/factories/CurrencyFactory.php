<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;


class CurrencyFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'currency_code' => $this->faker->currencyCode(),
            'currency_name' => $this->faker->currencyName(),
            'exchange_rate' => $this->faker->randomFloat(6, 1, 100),
            'date' => $this->faker->date(),
            'created_at' => fake()->date(),
            'updated_at' => fake()->date(),
        ];
    }
}
