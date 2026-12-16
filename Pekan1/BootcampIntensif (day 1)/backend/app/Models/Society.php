<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Foundation\Auth\User as Authenticatable;

class Society extends Authenticatable
{
    use HasApiTokens;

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

    protected $hidden = ['password', 'id', 'id_card_number'];

    public function regional() {
        return $this->belongsTo(Regional::class, 'regional_id');
    }

    public function validation() {
        return $this->hasOne(Validation::class, 'society_id');
    }

    public function application() {
        return $this->hasMany(InstallmentApplySociety::class, 'society_id');
    }
}
