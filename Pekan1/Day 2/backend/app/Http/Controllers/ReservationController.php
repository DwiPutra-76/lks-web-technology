<?php

namespace App\Http\Controllers;

use App\Http\Requests\ReservationRequest;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Requests\ValidationRequest;
use App\Models\ObservatorySlot;

class ReservationController extends Controller
{
    public function store(ReservationRequest $request) {
        $society = $request->user();

        $validation = $society->validation;
        if (!$validation || $validation->status !== 'accepted') {
            return response()->json(['message' => 'Your data validation must be accepted by validator before'], 401);
        }

        $already = Reservation::where('society_id', $society->id)
        ->where('observatory_slot_id', $request->observatory_slot_id)->exists();

        if ($already) {
            return response()->json(['message' => 'Application for a reservation can only be once'], 401);
        }

        return DB::transaction(function () use ($request, $society) {
            $obs = ObservatorySlot::lockForUpdate()->find($request->observatory_slot_id);

            $booked = $obs->reservations()->sum('total_tickets');
            if (($booked + $request->requested_tickets) > $obs->max_capacity) {
                return response()->json([
                    'message' => 'Requested ticket quantity exceeds available slot capacity',
                ], 422);
            }

            $prefix = 'OBS-' . date('Ymd') . '-';

            $count = Reservation::where('booking_code', 'like', $prefix . '%')->count() + 1;

            $bookingCode = $prefix . str_pad($count, 3, '0', STR_PAD_LEFT);

            Reservation::create([
                'society_id' => $society->id,
                'observatory_slot_id' => $obs->id,
                'booking_code' => $bookingCode,
                'total_tickets' => $request->requested_tickets,
                'total_price' => $request->requested_tickets * $request->price_per_slot,
                'status' => 'pending',
                'notes' => $request->notes,
            ]);

            return response()->json([
                'message' => 'Applying for reservation successfull'
            ], 200);
        });

    }

    public function index(Request $request) {
        $reservation = Reservation::with('observatorySlot.telescope')
        ->where('society_id', $request->user()->id)->get();

        return response()->json([
            'reservations' => $reservation->map(fn ($r) => [
                'id' => $r->id,
                'booking_code' => $r->booking_code,
                'total_tickets' => $r->total_tickets,
                'total_price' => (string) $r->total_price,
                'status' => $r->status,
                'notes' => $r->notes,
                'slot' => [
                    'id' => $r->observatorySlot->id,
                    'event_name' => $r->observatorySlot->event_name,
                    'event_date' => $r->observatorySlot->event_date,
                    'telescope' => $r->observatorySlot->telescope?->name,
                ],
            ]),
        ], 200);
    }
}
