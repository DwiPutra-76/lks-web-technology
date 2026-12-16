<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AvailableMonth extends Model
{
    protected $table = 'available_month';
    public $timestamps = false;

    public function instalments() {
        return $this->belongsTo(InstalmentCar::class, 'installment_id');
    }
}
