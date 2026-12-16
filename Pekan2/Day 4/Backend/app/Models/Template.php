<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Template extends Model
{
    protected $table = 'templates';

    protected $guarded = [];

    public function fields() {
        return $this->hasMany(TemplateField::class);
    }
}
