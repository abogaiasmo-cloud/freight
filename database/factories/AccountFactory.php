<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Accounts>
 */
class AccountFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'account_name' => fake()->name(),
            'account_type' => fake()->randomElement(['current', 'savings']),
            'created_at' => fake()->date(),
            'updated_at' => fake()->date(),

        ];
    }
}
   