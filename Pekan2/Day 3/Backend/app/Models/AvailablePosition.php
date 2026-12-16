<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AvailablePosition extends Model
{
    protected $table = 'available_positions';
    public $timestamps = false;

    protected $guarded = ['id'];

    public function jobVacancy() {
        return $this->belongsTo(JobVacancy::class);
    }

    public function applyPositions() {
        return $this->hasMany(JobApplyPosition::class, 'position_id');
    }

    public function applications() {
        return $this->belongsToMany(ApplySociety::class, 'job_apply_positions', 'position_id', 'job_apply,societies_id');
    }
    
}
