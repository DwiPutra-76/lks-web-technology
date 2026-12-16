<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\InstalmentCar;

class InstallmentController extends Controller
{

    private function format($c): array {
        return [
            'id' => $c->id,
            'car' => $c->cars,
            'brand' => $c->brand?->brand,
            'price' => (string) $c->price,
            'description' => $c->description,
            'available_month' => $c->availableMonth->map(fn ($month) => [
                'month' => $month->month,
                'description' => $month->description,
            ]),
        ];
    }
    
    public function index()
    {
        $cars = InstalmentCar::with(['brand', 'availableMonth'])->get();

        return response()->json(['cars' => $cars->map(fn ($c) => $this->format($c))], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    
    public function store($id)
    {
        
        /**
         * Display the specified resource.
        */
        //
        }
        public function show($id)
        {
            $car = InstalmentCar::with(['brand', 'availableMonth'])->find($id);

            if (!$car) {
                return response()->json(['message' => 'Installment not found'], 404);
            }

            return response()->json(['instalment' => $this->format($car), ], 200);
        }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
