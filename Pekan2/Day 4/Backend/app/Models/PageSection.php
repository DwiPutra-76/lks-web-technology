<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageSection extends Model
{
    protected $table = 'page_sections';

    protected $guarded = [];

    public function page() {
        return $this->belongsTo(Page::class, 'page_id');
    }

    public function template() {
        return $this->belongsTo(Template::class);
    }

    public function values() {
        return $this->hasMany(PageSectionValue::class, 'page_section_id');
    }
}
