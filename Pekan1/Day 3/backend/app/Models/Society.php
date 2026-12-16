<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Society extends Model
{
    protected $table = 'societies';
    public $timestamps = false;

    protected $fillable = [
        'id_card_number',
        'password',
        'name',
        'born_date',
        'gender',
        'address',
        'regional_id',
        'login_tokens',
    ];

    protected $hidden = [
        'id_card_number',
        'password',
    ];

    public function regional() {
        return $this->belongsTo(Regional::class, 'regional_id');
    }

    public function consultation() {
        return $this->hasOne(Consultation::class, 'society_id');
    }
}
