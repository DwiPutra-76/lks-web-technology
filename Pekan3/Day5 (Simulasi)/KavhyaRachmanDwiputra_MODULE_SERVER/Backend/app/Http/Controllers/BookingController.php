<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Booking;
use App\Models\FixturesTicket;
use Illuminate\Support\Facades\DB;

class BookingController extends Controller
{
    public function show() {
        $booking = Booking::with(['fixtureTicket', 'fixture.teams.stadiums', 'stadiumSection'])->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Bookings retrieved successfully',
            'data' => [
                'bookings' => $booking
            ]
        ], 200);
    }

    public function store(Request $request) {
        // $user = $request->user();

        return DB::transaction(function () use ($request) {
            $fixtureTicket = FixturesTicket::where('id', $request->fixture_ticket_id)
            ->lockForUpdate()->firstOrFail;

            $booking = Booking::create([
                'fixture_ticket_id' => $fixtureTicket->id,
                'quantity' => '1', 
                'booking_reference' => strtoupper(uniqid('BK-')),
            ]);
            return response()->json([
                'status' => 'success',
                'message' => 'Booking created successfully',
                'data' => [
                    'booking' => $booking
                ]
            ]);
        });

    }
}
