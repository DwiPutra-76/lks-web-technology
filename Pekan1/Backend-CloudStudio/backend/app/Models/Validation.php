<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Validation extends Model
{
    protected $table = 'validations';
    // public $timestamps = false;

    protected $guarded = ['id'];

    public function developer() {
        return $this->belongsTo(Developer::class, 'developer_id', 'id');
    }

    public function auditor() {
        return $this->belongsTo(Auditor::class, 'auditor_id', 'id');
    }
}
