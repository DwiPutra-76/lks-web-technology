<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Society extends Authenticatable
{
    use HasApiTokens, HasFactory;
    protected $table = 'societies';
    public $timestamps = false;

    protected $guarded = ['id'];
    protected $hidden = ['password', 'id'];

    public function regional() {
        return $this->belongsTo(Regional::class, 'regional_id');
    }

    public function consultation() {
        return $this->hasOne(Consultation::class, 'society_id');
    }

    public function vaccinations() {
        return $this->hasMany(Vaccination::class, 'society_id');
    }
}
