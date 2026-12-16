<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Brand extends Model
{
    protected $table = 'brand';
    public $timestamps = false;

    public function installments() {
        return $this->hasMany(Installment::class, 'brand_id', 'id');
    }
}
