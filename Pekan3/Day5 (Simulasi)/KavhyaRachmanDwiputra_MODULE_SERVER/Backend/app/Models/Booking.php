<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $table = 'bookings';

    protected $guarded = [];

    public function fixtureTicket() {
        return $this->belongsTo(FixturesTicket::class, 'id');
    }

    public function fixture() {
        return $this->belongsTo(Fixture::class, 'id');
    }

    public function stadiumSection() {
        return $this->belongsTo(StadiumSection::class, 'id');
    }
}
