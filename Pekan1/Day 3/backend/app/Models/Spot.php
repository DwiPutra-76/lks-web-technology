<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Spot extends Model
{
    protected $table = 'spots';
    public $timestamps = false;

    protected $fillable = [
        'regional_id',
        'name',
        'address',
        'serve',
        'capacity',
    ];

    public function regional() {
        return $this->belongsTo(Regional::class, 'regional_id');
    }

    public function vaccines() {
        return $this->belongsToMany(Vaccines::class, 'spot_vaccines', 'spot_id',  'vaccine_id');
    }

    public function medicals() {
        return $this->hasMany(Medical::class, 'spot_id');
    }

    public function vaccination() {
        return $this->hasMany(Vaccination::class);
    }
}
