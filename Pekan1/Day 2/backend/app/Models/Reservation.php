<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    protected $table = 'reservations';
    public $timestamps = false;

    protected $guarded = [];

    public function societies() {
        return $this->belongsTo(Society::class, 'society_id');
    }

    public function observatorySlot() {
        return $this->belongsTo(ObservatorySlot::class, 'observatory_slot_id');
    }
}
