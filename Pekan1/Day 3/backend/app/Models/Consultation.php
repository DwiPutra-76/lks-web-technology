<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Consultation extends Model
{
    protected $table = 'consultations';
    public $timestamps = false;

    protected $fillable = [
        'society_id',
        'status',
        'disease_history',
        'current_symptomps',
        'doctor_notes',
    ];

    public function societies() {
        return $this->belongsTo(Society::class, 'society_id');
    }

    public function medicals() {
        return $this->belongsTo(Medical::class, 'user_id');
    }
}
