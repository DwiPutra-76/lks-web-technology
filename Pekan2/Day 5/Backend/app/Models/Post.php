<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    protected $table = 'posts';
    
    protected $guarded = [];
    public $timestamps = false;

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function attachments(){
        return $this->belongsToMany(Post::class, 'post_attchments', 'storage_path', 'post_id');
    }
}
