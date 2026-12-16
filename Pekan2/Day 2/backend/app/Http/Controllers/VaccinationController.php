<?php

namespace App\Http\Controllers;

use App\Http\Requests\VaccinationRequest;
use Illuminate\Http\Request;
use App\Models\Consultation;
use App\Models\Vaccination;
use Illuminate\Support\Carbon;

class VaccinationController extends Controller
{
    public function registration(VaccinationRequest $request) {
        $society = $request->user();

        $consultation = Consultation::where('society_id', $society->id)->first();

        if (!$consultation || $consultation->status !== 'accepted') {
            return response()->json([
                'message' => 'Your consultation must be accepted by doctor before'
            ], 401);
        }

        $vaccination = Vaccination::where('society_id', $society->id)->orderBy('dose')->get();

        if ($vaccination->count() >= 2) {
            return response()->json([
                'message' => 'Society has been 2x vaccinated',
            ], 401);
        }

        $dose = $vaccination->count() + 1;

        if ($dose === 2) {
            $firstDate = Carbon::parse($vaccination->first()->date);
            $newDate = Carbon::parse($request->date);

            if ($firstDate->diffInDays($newDate, false) < 30) {
                return response()->json([
                    'message' => 'Wait at least +30 days from 1st vaccination',
                ], 401);
            }
        }

        Vaccination::create([
            'dose' => $dose,
            'date' => $request->date,
            'society_id' => $society->id,
            'spot_id' => $request->spot_id,
        ]);

        $label = $dose === 1 ? 'First' : 'Second';

        return response()->json([
            'message' => "$label vaccination registered successful",
        ], 200);
    }

    public function show(Request $request) {
        $society = $request->user();

        $vaccination = Vaccination::with('spot.regional', 'vaccine', 'doctor', 'officer')
        ->where('society_id', $society->id)
        ->get()->keyBy('dose');

        return response()->json([
            'vaccinations' => [
                'First' => $this->format($vaccination->get(1)),
                'Second' => $this->format($vaccination->get(2)),
                ]
        ]);
    }

    private function format($v) {
        if (!$v) {
            return null;
        }

        $vaccinator = $v->doctor ?? $v->officer;

        return [
            'queue' => $v->id,
            'dose' => $v->dose,
            'vaccination_date' => Carbon::parse($v->date)->toDateString(),
            'spot' => [
                'id' => $v->spot->id,
                'name' => $v->spot->name,
                'address' => $v->spot->address,
                'serve' => $v->spot->serve,
                'capacity' => $v->spot->capacity,
                'regional' => [
                    'id' => $v->spot->regional->id,
                    'province' => $v->spot->regional->province,
                    'district' => $v->spot->regional->district
                ],
            ],
            'status' => 'done',
            'vaccine' => $v->vaccine ? [
                'id' => $v->vaccine->id,
                'name' => $v->vaccine->name,
            ] : null,
            'vaccinator' => $vaccinator ? [

                'role' => $vaccinator->role,
                'name' =>$vaccinator->name
            ] : null,
        ];
    }
}
