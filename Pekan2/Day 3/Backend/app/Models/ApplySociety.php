<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ApplySociety extends Model
{
    protected $table = 'job_apply_societies';
    public $timestamps = false;

    protected $guarded = [];
    
    public function availablePotitions() {
        return $this->belongsToMany([AvailablePosition::class, 'job_apply_positions', 'job_apply_societies_id', 'position_id']);
    }

    public function applyPositions() {
        return $this->hasMany(JobApplyPosition::class, 'job_apply_societies_id');
    }

    public function society() {
        return $this->belongsTo(Society::class);
    }

    public function jobVacancy() {
        return $this->belongsTo(JobVacancy::class);
    }
}
