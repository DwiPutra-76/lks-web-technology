<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ObservatorySlot extends Model
{
    protected $table = 'observatory_slots';
    public $timestamps = false;

    protected $fillable = [
        'event_name',
        'event_date',
        'price_per_slot',
        'max_capacity',
        'booked_count',
    ];
    
    protected $hidden = ['telescope_id'];

    public function reservations() {
        return $this->hasMany(Reservation::class, 'observatory_slot_id');
    }

    public function telescope() {
        return $this->belongsTo(Telescope::class, 'telescope_id');
    }
}
