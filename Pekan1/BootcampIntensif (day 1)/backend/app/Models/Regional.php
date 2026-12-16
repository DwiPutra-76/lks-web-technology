<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Society;

class Regional extends Model
{
    protected $table = 'regionals';
    public $timestamps = false;

    protected $guarded = [];

    public function societies() {
        return $this->hasMany(Society::class, 'regional_id');
    }
}
