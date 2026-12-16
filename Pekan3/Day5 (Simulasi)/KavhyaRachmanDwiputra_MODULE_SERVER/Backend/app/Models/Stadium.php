<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Stadium extends Model
{
    protected $table = 'stadiums';
    public $timestamps = false;

    protected $guarded = [];

    public function fixtures() {
        return $this->hasMany(Fixture::class);
    }
}
