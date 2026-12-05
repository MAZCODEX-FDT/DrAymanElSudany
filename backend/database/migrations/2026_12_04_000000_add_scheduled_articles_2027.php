<?php

use App\Support\Rows;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Adds the 26 scheduled articles (10 Dec 2026 to 25 Dec 2027) to a site whose article table
 * was already filled. They come from database/data/seed.json, which `npm run build` writes
 * from src/data/articles.js. Each shows on the site from its published_on date. Slugs that
 * already exist are skipped; a fresh install gets them from ContentSeeder instead.
 */
return new class extends Migration
{
    private const FIRST_SCHEDULED = '2026-12-10';

    public function up(): void
    {
        $file = database_path('data/seed.json');
        if (! is_file($file) || ! DB::table('articles')->exists()) {
            return;
        }

        $seed = json_decode((string) file_get_contents($file), true) ?: [];
        $sort = (int) DB::table('articles')->max('sort');
        foreach ($seed['articles'] ?? [] as $row) {
            if (($row['published_on'] ?? '') < self::FIRST_SCHEDULED || DB::table('articles')->where('slug', $row['slug'])->exists()) {
                continue;
            }
            $row['sort'] = ++$sort;
            Rows::insert('articles', Rows::filter('articles', $row));
        }
    }

    public function down(): void
    {
        $file = database_path('data/seed.json');
        $seed = is_file($file) ? (json_decode((string) file_get_contents($file), true) ?: []) : [];
        $slugs = array_column(array_filter($seed['articles'] ?? [], fn ($a) => ($a['published_on'] ?? '') >= self::FIRST_SCHEDULED), 'slug');
        DB::table('articles')->whereIn('slug', $slugs)->delete();
    }
};
