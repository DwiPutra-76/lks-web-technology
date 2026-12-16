<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Override;
use Illuminate\Support\Str;

class Page extends Model
{
    protected $table = 'pages';

    protected $guarded = ['id'];

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    protected static function booted(): void {
        static::creating(function ($post) {
            $post->slug = static::generateUniqueSlug($post->title, $post->id);
        });

        static::updating(function ($post) {
            if ($post->isDirty('title')) {
                $post->slug = static::generateUniqurSlug($post->title, $post->id);
            }
        });
    }

    public function user() {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }
}
