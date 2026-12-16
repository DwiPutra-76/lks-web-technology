<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Team extends Model
{
    protected $table = 'teams';
    public $timestamps = false;

    protected $guarded = [];

    public function fixture() {
        return $this->belongsTo(Fixture::class);
    }
}
