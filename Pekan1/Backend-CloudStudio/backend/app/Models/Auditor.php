<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Override;

class Auditor extends Authenticatable
{
    use HasApiTokens, HasFactory;

    protected $appends = ['role'];

    public function getRoleAttribute() {
        return 'auditor';
    }

    protected $table = 'auditors';
    public $timestamps = false;

    protected $guarded = ['id'];
    protected $hidden = ['password', 'remember_token', 'id'];
    
    protected function casts()
    {
        return [
            'password' => 'hashed',
        ];
    }

    public function validations() {
        return $this->hasMany(Validation::class, 'auditor_id', 'id');
    }
}
