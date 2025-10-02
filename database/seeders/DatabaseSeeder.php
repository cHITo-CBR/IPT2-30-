<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        User::updateOrCreate(
            ['email' => 'admin@sfms.local'],
            [
                'name' => 'System Admin',
                'username' => 'admin',
                'role' => 'admin',
                'password' => Hash::make('admin123'),
            ]
        );

        User::updateOrCreate(
            ['email' => 'faculty@sfms.local'],
            [
                'name' => 'Faculty User',
                'username' => 'faculty',
                'role' => 'faculty',
                'password' => Hash::make('faculty123'),
            ]
        );

        User::updateOrCreate(
            ['email' => 'student@sfms.local'],
            [
                'name' => 'Student User',
                'username' => 'student',
                'role' => 'student',
                'password' => Hash::make('student123'),
            ]
        );
    }
}
