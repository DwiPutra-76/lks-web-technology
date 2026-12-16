<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Override;
use Illuminate\Support\Str;

class Page extends Model
{
    protected $table = 'pages';
    
    protected $guarded = ['id'];

    // #[Override]
    public function getRouteKeyName()
    {
        return 'slug';
    }

    protected static function booted(): void {
        static::creating(function ($post) {
            $post->slug = static::generateUniqueSlug($post->title, $post->id);
        });

        static::updating(function ($post) {
            if ($post->isDirty('title')) {
                $post->slug =  static::generateUniqueSlug($post->title, $post->id);
            }
        });
    }

    protected static function generateUniqueSlug(string $title, ?int $ignoreId = null): string {
        $baseSlug = Str::slug($title);
        $slug = $baseSlug;
        $counter = 1;

        while (static::where('slug', $slug) ->when($ignoreId, fn ($q) => $q
        ->where('id',  '!=', $ignoreId))->exists()) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    public function user() {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function sections() {
        return $this->hasMany(PageSection::class)->orderBy('position');
    }
}
