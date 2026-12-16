<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Medical extends Model
{
    protected $table = 'medicals';
    public $timestamps = false;

    protected $guarded = [];

    public function doctorVaccinations() {
        return $this->hasMany(Vaccination::class, 'doctor_id');
    }

    public function officerVaccination() {
        return $this->hasMany(Vaccination::class, 'officer_id');
    }
}
