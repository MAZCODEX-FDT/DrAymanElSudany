<?php

namespace App\Services;

use App\Support\Settings;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

use function Illuminate\Support\defer;

/**
 * Meta Conversions API: the server-side copy of the Pixel's Lead and Contact events, so ads still measure
 * when the browser blocks the Pixel. The browser sends the same event_id, and Meta keeps only one of the two.
 *
 * Only technical data is sent (event name, page, IP, browser, Meta's own _fbp/_fbc cookies).
 * Never the visitor's name, phone number or anything they wrote in a form.
 *
 * Off until both are set: the Pixel ID (Dashboard > Settings, or META_PIXEL_ID) and META_CAPI_TOKEN in .env.
 */
class MetaConversions
{
    public function pixelId(): string
    {
        $id = trim(Settings::get('meta_pixel_id')) ?: (string) config('services.meta.pixel_id');

        return preg_match('/^\d{6,20}$/', $id) ? $id : '';
    }

    public function enabled(): bool
    {
        return $this->pixelId() !== '' && (string) config('services.meta.capi_token') !== '';
    }

    /** Queue one event to be sent after the response has gone back to the visitor (no waiting on Meta). */
    public function send(Request $request, string $event, ?string $eventId, ?string $page, array $custom = []): void
    {
        if (! $this->enabled()) {
            return;
        }
        $body = $this->payload($request, $event, $eventId, $page, $custom);
        $pixel = $this->pixelId();
        defer(function () use ($pixel, $body) {
            try {
                $res = Http::timeout(5)->asJson()->post(
                    'https://graph.facebook.com/'.config('services.meta.graph_version').'/'.$pixel.'/events',
                    $body + ['access_token' => (string) config('services.meta.capi_token')]
                );
                if ($res->failed()) {
                    Log::warning('meta capi: '.$res->status().' '.mb_substr($res->body(), 0, 300));
                }
            } catch (\Throwable $e) {
                Log::warning('meta capi: '.$e->getMessage());
            }
        });
    }

    public function payload(Request $request, string $event, ?string $eventId, ?string $page, array $custom = []): array
    {
        $path = '/'.ltrim(preg_replace('#[^A-Za-z0-9/_\-]#', '', (string) $page), '/');
        $user = array_filter([
            'client_ip_address' => $request->ip(),
            'client_user_agent' => mb_substr((string) $request->userAgent(), 0, 400),
            'fbp' => $this->cookie($request, '_fbp'),
            'fbc' => $this->cookie($request, '_fbc'),
        ]);
        $data = array_filter([
            'event_name' => $event,
            'event_time' => time(),
            'event_id' => preg_match('/^[A-Za-z0-9_-]{8,64}$/', (string) $eventId) ? $eventId : null,
            'action_source' => 'website',
            'event_source_url' => $request->getSchemeAndHttpHost().$path,
            'user_data' => $user,
            'custom_data' => $custom ?: null,
        ], fn ($v) => $v !== null);
        $body = ['data' => [$data]];
        if ($code = (string) config('services.meta.test_event_code')) {
            $body['test_event_code'] = $code;
        }

        return $body;
    }

    /** Meta's own first-party cookies (fb.1.<time>.<random>); anything else is ignored. */
    private function cookie(Request $request, string $name): ?string
    {
        $v = (string) $request->cookies->get($name, '');

        return preg_match('/^fb\.\d\.\d+\.[A-Za-z0-9_.-]{1,200}$/', $v) ? $v : null;
    }
}
