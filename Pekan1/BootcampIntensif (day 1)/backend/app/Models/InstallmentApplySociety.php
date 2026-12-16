<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InstallmentApplySociety extends Model
{
    protected $table = 'installment_apply_societies';
    public $timestamps = false;

    protected $fillable = [
        'society_id',
        'installment_id',
        'months',
        'nominal',
        'notes',
    ];

    public function installment() {
        return $this->belongsTo(InstalmentCar::class, 'installment_id');
    }

    public function status() {
        return $this->hasOne(InstallmentApplySociety::class, 'installment_apply_societies');
    }
}
