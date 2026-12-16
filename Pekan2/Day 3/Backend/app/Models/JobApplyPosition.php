<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobApplyPosition extends Model
{
    protected $table = 'job_apply_positions';
    public $timestamps = false;

    protected $guarded = [];

    public function society() {
        return $this->belongsTo(Society::class);
    }

    public function jobVacancy() {
        return $this->belongsTo(JobVacancy::class);
    }

    public function availablePosition() {
        return $this->belongsTo(AvailablePosition::class, 'position_id');
    }

    public function jobApplySociety() {
        return $this->belongsTo(ApplySociety::class, 'job_apply_societies_id');
    }
}
