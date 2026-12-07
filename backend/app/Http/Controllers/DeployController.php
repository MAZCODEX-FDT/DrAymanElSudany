<?php

namespace App\Http\Controllers;

use Database\Seeders\ContentSeeder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;

/**
 * Called by the GitHub deploy workflow right after it copies the new files to Bluehost: POST /deploy/finish.
 * Proof that the caller may do this: just before the call, the workflow writes a one-time random code over FTP to
 * storage/app/deploy.pending and sends the same code in the X-Deploy-Code header. Only someone who can write files on
 * the server can do that, so no extra shared secret is needed. The file is deleted on every attempt.
 * Runs the database migrations, adds any default content that is missing, and clears the cached config and views.
 */
class DeployController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $file = storage_path('app/deploy.pending');
        $expected = is_file($file) ? trim((string) file_get_contents($file)) : '';
        if (is_file($file)) {
            @unlink($file);
        }
        $code = (string) $request->header('X-Deploy-Code', '');
        if (strlen($expected) < 32 || ! hash_equals($expected, $code)) {
            return response()->json(['error' => 'forbidden'], 403);
        }

        // Migrate first: with CACHE_STORE=database, clearing the cache needs the cache table.
        Artisan::call('migrate', ['--force' => true]);
        Artisan::call('optimize:clear');
        $seeded = (new ContentSeeder)->run();

        return response()->json(['ok' => true, 'seeded' => $seeded], 200, ['Cache-Control' => 'no-store']);
    }
}
