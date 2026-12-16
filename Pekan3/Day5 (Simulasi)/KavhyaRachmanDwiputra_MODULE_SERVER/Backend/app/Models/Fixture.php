<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Fixture extends Model
{
    protected $table = 'fixtures';

    protected $guarded = [];

    public function teams() {
        return $this->hasMany(Team::class, 'id');
    }

    public function stadiums() {
        return $this->belongsTo(Stadium::class, 'id');
    }

    public function fixtureTickets() {
        return $this->hasMany(FixturesTicket::class, 'fixture_id');
    }

}
