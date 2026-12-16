<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Wallet extends Model
{
    protected $table = 'wallets';

    protected $guarded = [];

    public function currencies() {
        return $this->belongsTo(Currency::class, 'id');
    }

    public function users() {
        return $this->belongsTo(User::class, 'id');
    }

    public function transactions() {
        return $this->hasMany(Transaction::class, 'wallet_id');
    }
}
