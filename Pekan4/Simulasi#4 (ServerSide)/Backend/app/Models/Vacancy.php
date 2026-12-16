<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vacancy extends Model
{
    protected $table = 'job_vacancies';
    
    protected $guarded = [];

    public function category() {
        return $this->belongsTo(JobCategory::class, 'job_category_id');
    }

    public function regional() {
        return $this->belongsTo(Regional::class);
    }

    public function availablePositions() {
        return $this->hasMany(VacancyPosition::class, 'vacancy_id');
    }
}
