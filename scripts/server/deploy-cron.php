<?php

/*
| Runs on Bluehost from a cPanel cron job, every minute:
|   /opt/cpanel/ea-php85/root/usr/bin/php -q /home1/zobblamy/draymanel-sudany/deploy-cron.php
| The GitHub deploy (.github/workflows/deploy.yml) uploads drayman-app.zip (and this file) next to public_html over FTP.
| When a new zip is there, this script swaps it in as drayman-app (keeping the server-only .env and storage/), then
| runs the database updates. It writes deploy-status.json, which the workflow reads back over FTP.
| No web request is involved, so nothing here is reachable from the internet and Bluehost's firewall never sees it.
*/

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

$home = __DIR__;
$zipFile = $home.'/drayman-app.zip';
// Heartbeat: proves the cron job really fires. The workflow prints it when it has to wait.
$beat = fn (string $state) => @file_put_contents($home.'/deploy-cron.heartbeat', date('c').' '.$state."\n");
if (! is_file($zipFile)) {
    $beat('idle');
    exit(0); // nothing to deploy
}

$lock = fopen($home.'/deploy-cron.lock', 'c');
if (! $lock || ! flock($lock, LOCK_EX | LOCK_NB)) {
    $beat('busy: a previous run still holds the lock');
    exit(0); // a previous run is still busy
}
$beat('installing');

$release = is_file($home.'/drayman-app.release') ? trim((string) file_get_contents($home.'/drayman-app.release')) : '';

function done(int $status, array $body): void
{
    global $home, $release, $zipFile;
    if ($status !== 200) {
        @unlink($zipFile); // don't retry a broken upload every minute; the next deploy uploads a fresh one
    }
    $body = ['release' => $release, 'status' => $status, 'at' => date('c')] + $body;
    file_put_contents($home.'/deploy-status.json', json_encode($body, JSON_PRETTY_PRINT)."\n");
    echo json_encode($body), "\n";
    exit($status === 200 ? 0 : 1);
}

function rrmdir(string $dir): void
{
    if (! is_dir($dir) || is_link($dir)) {
        @unlink($dir);

        return;
    }
    $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS), RecursiveIteratorIterator::CHILD_FIRST);
    foreach ($it as $f) {
        $f->isDir() && ! $f->isLink() ? @rmdir($f->getPathname()) : @unlink($f->getPathname());
    }
    @rmdir($dir);
}

if (! class_exists('ZipArchive')) {
    @unlink($zipFile);
    done(500, ['error' => 'PHP zip extension is missing']);
}

@set_time_limit(600);
@ignore_user_abort(true);

$app = $home.'/drayman-app';
$next = $home.'/drayman-app.next';
$old = $home.'/drayman-app.old';
rrmdir($next);
rrmdir($old);

$zip = new ZipArchive();
if ($zip->open($zipFile) !== true) {
    @unlink($zipFile);
    done(500, ['error' => 'cannot open zip']);
}
$files = $zip->numFiles;
// The zip holds a top folder drayman-app/, so extracting to $home.'/x' would nest it. Extract to a temp parent.
$tmp = $home.'/drayman-app.unzip';
rrmdir($tmp);
if (! $zip->extractTo($tmp)) {
    $zip->close();
    rrmdir($tmp);
    done(500, ['error' => 'extract failed']);
}
$zip->close();
if (! is_dir($tmp.'/drayman-app') || ! rename($tmp.'/drayman-app', $next)) {
    rrmdir($tmp);
    done(500, ['error' => 'unexpected zip layout']);
}
rrmdir($tmp);

// Keep what lives only on the server.
if (is_file($app.'/.env')) {
    copy($app.'/.env', $next.'/.env');
    @chmod($next.'/.env', 0600);
}
if (is_dir($app.'/storage')) {
    rrmdir($next.'/storage');
    rename($app.'/storage', $next.'/storage');
}
foreach (['storage/app', 'storage/logs', 'storage/framework/sessions', 'storage/framework/views', 'storage/framework/cache/data', 'bootstrap/cache'] as $d) {
    if (! is_dir($next.'/'.$d)) {
        @mkdir($next.'/'.$d, 0755, true);
    }
}
// Stale compiled config/routes from the old release must not survive.
foreach (glob($next.'/bootstrap/cache/*.php') ?: [] as $f) {
    @unlink($f);
}

if (is_dir($app) && ! rename($app, $old)) {
    done(500, ['error' => 'cannot move the current app aside']);
}
if (! rename($next, $app)) {
    if (is_dir($old)) {
        rename($old, $app);
    }
    done(500, ['error' => 'cannot put the new app in place']);
}
rrmdir($old);
@unlink($zipFile);

if (function_exists('opcache_reset')) {
    @opcache_reset();
}


// Database updates, the same as /deploy/finish: clear caches, run migrations, add missing default content.
try {
    require $app.'/vendor/autoload.php';
    $laravel = require $app.'/bootstrap/app.php';
    $kernel = $laravel->make(Illuminate\Contracts\Console\Kernel::class);
    $kernel->bootstrap();
    // Migrate first: with CACHE_STORE=database, clearing the cache needs the cache table.
    $kernel->call('migrate', ['--force' => true]);
    $kernel->call('optimize:clear');
    $seeded = (new Database\Seeders\ContentSeeder)->run();
} catch (Throwable $e) {
    done(500, ['ok' => false, 'files' => $files, 'error' => 'database update failed: '.$e->getMessage()]);
}

done(200, ['ok' => true, 'files' => $files, 'seeded' => $seeded]);
