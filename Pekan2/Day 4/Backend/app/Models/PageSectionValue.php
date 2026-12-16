<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageSectionValue extends Model
{
    protected $table = 'section_field_values';

    protected $guarded = [];

    public function pageSection() {
        return $this->belongsTo(PageSection::class);
    }

    public function templateField() {
        return $this->belongsTo(TemplateField::class);
    }
}
