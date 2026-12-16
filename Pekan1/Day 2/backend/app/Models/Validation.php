<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Validation extends Model
{
    protected $tabel = 'validations';
    public $timestamps = false;

    protected $fillable = [
        'society_id',
        'status',
        'institution',
        'occupation',
        'reason_accepted',
        'validator_notes',
        'validator',
    ];

    public function societies() {
        return $this->belongsTo(Society::class, 'society_id');
    }

    public function validator() {
        return $this->belongsTo(Validator::class, 'validator_id');
    }
}
