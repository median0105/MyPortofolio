<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;

class SiteSetting extends Model
{
    protected $fillable = [
        'key',
        'value',
    ];

    public static function keyed(array $keys = []): array
    {
        $query = static::query();

        if ($keys !== []) {
            $query->whereIn('key', $keys);
        }

        return $query
            ->get(['key', 'value'])
            ->mapWithKeys(fn (SiteSetting $setting): array => [$setting->key => $setting->value])
            ->all();
    }

    public static function upsertKeyValues(array $payload): void
    {
        Collection::make($payload)
            ->filter(fn ($value): bool => $value !== null)
            ->each(function ($value, $key): void {
                static::updateOrCreate(
                    ['key' => $key],
                    ['value' => is_array($value) ? json_encode($value) : (string) $value],
                );
            });
    }
}
