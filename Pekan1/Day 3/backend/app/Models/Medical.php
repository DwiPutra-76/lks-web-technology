<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Medical extends Model
{
    protected $table = 'medicals';
    public $timestamps = false;

    protected $fillable = [
        'spot_id',
        'user_id',
        'role',
        'name',
    ];

    public function spot() {
        return $this->belongsTo(Spot::class, 'spot_id');
    }

    public function user() {
        return $this->belongsTo(User::class, 'user_id');
    }
}
