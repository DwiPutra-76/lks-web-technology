<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Validation extends Model
{
    protected $table = 'validations';
    
    protected $guarded = [];

    public function jobCategory() {
        return $this->belongsTo(JobCategory::class);
    }

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function validator() {
        return $this->belongsTo(User::class, 'validator_id');
    }
}
