<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TrackingEvent;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TrackController extends Controller
{
    private const ALLOWED = [
        'page_view',
        'product_view',
        'scroll_depth',
        'cta_click',
        'section_enter',
        'lead_submit',
        'session_start',
    ];

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'sessionId' => ['required', 'string', 'max:120'],
            'type' => ['required', 'string', 'max:64'],
            'target' => ['nullable', 'string', 'max:200'],
            'value' => ['nullable', 'string', 'max:200'],
            'meta' => ['nullable'],
        ]);

        if (! in_array($data['type'], self::ALLOWED, true)) {
            return response()->json(['ok' => false, 'error' => 'invalid event type'], 400);
        }

        $meta = null;
        if (array_key_exists('meta', $data) && $data['meta'] !== null) {
            $meta = substr(json_encode($data['meta']), 0, 2000);
        }

        TrackingEvent::create([
            'sessionId' => substr($data['sessionId'], 0, 120),
            'type' => $data['type'],
            'target' => isset($data['target']) ? substr($data['target'], 0, 200) : null,
            'value' => isset($data['value']) ? substr($data['value'], 0, 200) : null,
            'meta' => $meta,
        ]);

        return response()->json(['ok' => true]);
    }
}
