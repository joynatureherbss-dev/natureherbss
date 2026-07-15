<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Models\TrackingEvent;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LeadController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'sessionId' => ['nullable', 'string', 'max:120'],
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:200'],
            'phone' => ['nullable', 'string', 'max:40'],
            'product' => ['required', 'string', 'max:120'],
            'message' => ['nullable', 'string', 'max:1000'],
        ]);

        $sessionId = substr((string) ($data['sessionId'] ?? 'anon'), 0, 120);

        $lead = Lead::create([
            'sessionId' => $sessionId,
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['phone'] ?? null,
            'product' => $data['product'],
            'message' => $data['message'] ?? null,
        ]);

        TrackingEvent::create([
            'sessionId' => $sessionId,
            'type' => 'lead_submit',
            'target' => $data['product'],
            'value' => $data['email'],
        ]);

        return response()->json(['ok' => true, 'id' => $lead->id]);
    }
}
