<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Spot;
use App\Models\Vaccines;
use Carbon\Carbon;
use App\Models\Vaccination;

class SpotController extends Controller
{
    public function getAll(Request $request) {
        $society = $request->user();

        $spots =  Spot::with('vaccines')->where('regional_id', $society->regional_id)->get();

        $allVaccines = Vaccines::all();

        $response = $spots->map(function ($spot) use ($allVaccines) {
            return [
                'id' => $spot->id,
                'name' => $spot->name,
                'address' => $spot->address,
                'serve' => $spot->serve,
                'capacity' => $spot->capacity,
                'available_vaccines' => $this->availableVaccines($spot, $allVaccines),
            ]; 
        },);

        return response()->json($response, 200);
    }

    private function availableVaccines($spot, $allVaccines) {
        $ids = $spot->vaccines->pluck('id');

        $result = [];
        foreach ($allVaccines as $vaccine) {
            $result[$vaccine->name] = $ids->contains($vaccine->id);
        }

        return $result;
    }

    public function show(Request $request, $id) {
        $spot = Spot::with('vaccines')->findOrFail($id);

        $date = Carbon::parse($request->query('date', Carbon::today()));

        $count = Vaccination::query()->where('spot_id', $spot->id)
        ->whereDate('date', $date->toDateString())
        ->count();

        return response()->json([
            'date' => $date->format('F j, Y'),
            'spot' => [
                'id' => $spot->id,
                'name' => $spot->name,
                'address' => $spot->address,
                'serve' => $spot->serve,
                'capacity' => $spot->capacity,
            ],
            'vaccination_count' => $count,
        ], 200);
    }
}
