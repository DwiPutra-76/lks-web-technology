<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
// use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Foundation\Auth\User as Authenticatable;

class Society extends Authenticatable
{
    use HasApiTokens;

    protected $table = 'societies';
    public $timestamps = false;

    protected $fillable = [
        'username',
        'password',
        'name',
        'member_type',
        'born_date',
        'gender',
        'address',
        'regional_id',
        'login_tokens',
    ];

    protected $hidden = ['password', 'id',];

    public function regional() {
        return $this->belongsTo(Regional::class, 'regional_id');
    }

    public function validation() {
        return $this->hasOne(Validation::class, 'society_id');
    }

    public function reservations() {
        return $this->hasMany(Reservation::class, 'society_id');
    }
}
