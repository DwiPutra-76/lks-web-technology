<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PostAttachments extends Model
{
    protected $table = 'post_attachments';
    
    protected $guarded = [];

    public function posts() {
        return $this->belongsToMany(Post::class, 'post_attachments','post_id');
    }
}
