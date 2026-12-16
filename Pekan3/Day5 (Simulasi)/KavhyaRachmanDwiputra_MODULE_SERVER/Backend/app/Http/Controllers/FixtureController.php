<?php

namespace App\Http\Controllers;

use App\Models\Fixture;
use Illuminate\Http\Request;

class FixtureController extends Controller
{
    public function index() {
        $fixture = Fixture::with(['teams', 'stadiums'])->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Fixtures retrieved successfully',
            'fixtures' => $fixture
        ], 200);
    }

    public function byId($id) {
        // $fixture = Fixture::->where('id', )->get();
        
        $fixture = Fixture::with(['fixtureTickets', 'teams', 'stadiums'])->find($id);

        return response()->json([
            'status' => 'success',
            'message' => 'Fixture details retrieved successully',
            'data' => [
                'fixture' => [
                    $fixture
                ]
            ]
        ], 200);
    }
}
