<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FixturesTicket extends Model
{
    protected $table = 'fixture_tickets';

    protected $guarded = [];
    
    public function fixture() {
        return $this->belongsTo(Fixture::class);
    }
}
