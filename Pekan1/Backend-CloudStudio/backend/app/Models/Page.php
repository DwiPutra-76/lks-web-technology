<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Override;

class Page extends Model
{
    protected $table = 'pages';
    
    protected $guarded = ['id'];

    public function getRouteKey()
    {
        return 'slug';
    }

    public static function booted(): void {
        static::creating(function ($post) {
            $post->slug= static::generateUniqueSlug($post->title);
        });

        static::updating(function ($post) {
            if ($post->isDirty('title')) {
                $post->slug = static::generateUniqueSlug($post->title, $post->id);
            }
        });
    }

    // protected static function generateUniqueSlug(string $title, ?int $ignoreId = null)
}
