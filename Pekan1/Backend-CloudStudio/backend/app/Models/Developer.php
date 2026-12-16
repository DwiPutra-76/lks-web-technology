<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;

class Developer extends Authenticatable
{
    use HasApiTokens, HasFactory;

    protected $appends = ['role'];

    public function getRoleAttribute() {
        return 'developer';
    }

    protected $table = 'developers';
    public $timestamps = false;

    protected $guarded = ['id'];
    protected $hidden = ['password', 'remember_token', 'id'];

    protected function casts(): array {
        return [
            'password' => 'hashed',
        ];
    }

    public function validation() {
        return $this->hasOne(Validation::class, 'developer_id', 'id');
    }
}
