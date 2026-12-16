<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Validator extends Model
{
    protected $table = 'validators';
    public $timestamps = false;

    protected $guarded = [];

    public function user() {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    public function validations() {
        return $this->hasMany(Validation::class, 'validator_id', 'id');
    }
}
