<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Regional extends Model
{
    protected $table = 'regionals';
    public $timestamps = false;

    protected $hidden = ['created_at', 'updated_at'];

    protected $guarded = [];

    public function users() {
        return $this->hasMany(User::class, 'regional_id');
    }
}
