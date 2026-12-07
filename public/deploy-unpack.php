<?php

/*
| Unpacks the Laravel app uploaded by the GitHub deploy (.github/workflows/deploy.yml).
| Shared hosting drops FTP connections when thousands of small files are copied one by one, so the workflow uploads
| one zip next to public_html and calls this page. It needs no Laravel (vendor may not exist yet).
|
| Guard: the workflow writes a fresh random code to ../deploy-unpack.code over FTP and sends the same code in the
| X-Deploy-Code header. The file is deleted on the first attempt, right or wrong, so a code works once.
|
| Swap: the zip is extracted to ../drayman-app.next, the server-only .env and storage/ are moved into it from the
| current app, then the folders are swapped and the old one removed. Anything else in the old app is replaced.
*/

header('Content-Type: application/json');
header('Cache-Control: no-store');

function done(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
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

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    done(405, ['error' => 'POST only']);
}

$home = dirname(__DIR__);
$codeFile = $home.'/deploy-unpack.code';
$expected = is_file($codeFile) ? trim((string) file_get_contents($codeFile)) : '';
if (is_file($codeFile)) {
    @unlink($codeFile);
}
$given = (string) ($_SERVER['HTTP_X_DEPLOY_CODE'] ?? '');
if (strlen($expected) < 32 || ! hash_equals($expected, $given)) {
    done(403, ['error' => 'forbidden']);
}

$zipFile = $home.'/drayman-app.zip';
if (! is_file($zipFile)) {
    done(400, ['error' => 'drayman-app.zip not found']);
}
if (! class_exists('ZipArchive')) {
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

done(200, ['ok' => true, 'files' => $files]);
