<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Brand extends Model
{
    protected $table = 'brand';
    public $timestamps = false;

    public function instalments() {
        return $this->hasMany(InstalmentCar::class, 'brand_id');
    }
}
