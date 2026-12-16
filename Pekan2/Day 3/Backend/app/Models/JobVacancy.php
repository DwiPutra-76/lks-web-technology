<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobVacancy extends Model
{
    protected $table = 'job_vacancies';
    public $timestamps = false;

    protected $guarded = ['id'];

    public function jobCategory() {
        return $this->belongsTo(JobCategory::class, 'job_category_id');
    }

    public function availablePositions() {
        return $this->hasMany(AvailablePosition::class);
    }

    public function applications() {
        return $this->hasMany(ApplySociety::class);
    }
}
