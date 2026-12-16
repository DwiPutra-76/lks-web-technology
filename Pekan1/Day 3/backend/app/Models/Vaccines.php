<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vaccines extends Model
{
    protected $table = 'vaccines';
    public $timestamps = false;

    public function spots() {
        return $this->belongsToMany(Spot::class, 'spot_vaccines');
    }
}
