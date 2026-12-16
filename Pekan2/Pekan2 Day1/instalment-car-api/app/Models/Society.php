<?php

namespace App\Models;

use Illuminate\Console\Application;
use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Society extends Model
{
    use HasApiTokens;

    protected $table = "societies";
    public $timestamps = false;

    protected $fillable = [
        "id_card_number", "password", "name", "born_date", "gender", "address", "regional_id"
    ];

    protected $hidden = ["id", "login_tokens", "password", "id_card_number"];

    public function regional() {
        return $this->belongsTo(Regional::class, 'regional_id', 'id');
    }

    public function validation() {
        return $this->hasOne(Validation::class, 'society_id', 'id');
    }

    public function applySocieties() {
        return $this->hasMany(Application::class, 'society_id', 'id');
    }
}
