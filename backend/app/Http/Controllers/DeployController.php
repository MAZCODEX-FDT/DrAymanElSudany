<?php

namespace App\Http\Controllers;

use Database\Seeders\ContentSeeder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;

/**
 * Called by the GitHub deploy workflow right after it copies the new files to Bluehost:
 * POST /deploy/finish with header X-Deploy-Token: <CLINIC_DEPLOY_TOKEN>.
 * Runs the database migrations, adds any default content that is missing, and clears the cached config and views.
 * Hosts without SSH cannot run artisan, so this is the only way to finish an update automatically.
 */
class DeployController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $expected = (string) config('clinic.deploy_token');
        $token = (string) $request->header('X-Deploy-Token', '');
        if (strlen($expected) < 32 || ! hash_equals($expected, $token)) {
            return response()->json(['error' => 'forbidden'], 403);
        }

        Artisan::call('optimize:clear');
        Artisan::call('migrate', ['--force' => true]);
        $seeded = (new ContentSeeder)->run();

        return response()->json(['ok' => true, 'seeded' => $seeded], 200, ['Cache-Control' => 'no-store']);
    }
}
