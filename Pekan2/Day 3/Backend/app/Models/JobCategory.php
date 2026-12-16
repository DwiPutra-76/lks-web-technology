<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobCategory extends Model
{
    protected $table = 'job_categories';
    public $timestamps = false;

    protected $guarded = ['id'];

    public function validation() {
        return $this->hasMany(Validation::class);
    }

    public function jobVacancies() {
        return $this->hasMany(JobVacancy::class, 'job_category_id');
    }
}
