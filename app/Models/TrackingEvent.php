<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class TrackingEvent extends Model
{
    protected $table = 'TrackingEvent';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = [
        'id',
        'sessionId',
        'type',
        'target',
        'value',
        'meta',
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
