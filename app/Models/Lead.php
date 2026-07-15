<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Lead extends Model
{
    protected $table = 'Lead';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = [
        'id',
        'sessionId',
        'name',
        'email',
        'phone',
        'product',
        'message',
        'createdAt',
    ];

    protected $casts = [
        'createdAt' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(function (self $model): void {
            if (! $model->id) {
                $model->id = (string) Str::ulid();
            }
            if (! $model->createdAt) {
                $model->createdAt = now();
            }
        });
    }
}
