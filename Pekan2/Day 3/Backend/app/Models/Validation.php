<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Validation extends Model
{
    protected $table = 'validations';
    public $timestamps = false;

    protected $guarded = [];

    public function societies() {
        return $this->hasMany(Society::class, 'society_id');
    }

    public function validator() {
        return $this->belongsTo(Validator::class, 'validator_id');
    }

    public function jobCategory() {
        return $this->belongsTo(JobCategory::class);
    }
}
