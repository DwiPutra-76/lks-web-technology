<?php

namespace App\Http\Controllers;

use App\Models\Vaccine;
use Illuminate\Http\Request;
use App\Models\Spot;
use Carbon\Carbon;

class SpotController extends Controller
{
    public function index(Request $request) {
        $society = $request->user();

        $spots = Spot::with('vaccines')->where('regional_id', $society->regional_id)->get();

        $data = $spots->map(function ($spot) {
            $spot->makeHidden(['vaccines']);

            $allVaccines = Vaccine::pluck('name')->mapWithKeys(fn ($name) => [$name => false]);
            $availableVaccines = $spot->vaccines->mapWithKeys(fn ($v) => [$v->name => true])->toArray();

            $spotDatas = $spot->toArray();
            $spotDatas['available_vaccines'] = array_merge($allVaccines->toArray(), $availableVaccines);

            return $spotDatas;
        });

        return response()->json([
            'message' => 'Spot Vaccine Data retrieved successful', 
            'spots' => $data,
        ]);
    }

    public function byId(Request $request, $id) {
        $spot = Spot::findOrFail($id);
        $date = Carbon::parse($request->query('date', today()));

        return response()->json([
            'date' => $date->format('F j, Y'),
            'spot' => $spot->only(['id', 'name', 'address', 'serve', 'capacity']),
            'vaccination_count' => $spot->vaccinations()->whereDate('date', $date)->count(),
        ]);
    }
}
