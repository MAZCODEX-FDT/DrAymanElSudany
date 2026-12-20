<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * The doctor's website edits (20 Dec 2026) for a site whose content tables were already filled.
 * New text comes from database/data/seed.json (written by `npm run build` from src/data), so the
 * live database matches the defaults in the code:
 *  - 8 procedure pages (titles, who-for lists, spinal 4th step, cost factors, risk text)
 *  - main clinic hours, address (elevator) and the second clinic number
 *  - English doctor titles and bio on the home and About pages
 *  - the "Diagnostic cerebral angiography" article's English title
 * Fresh installs get all of this from ContentSeeder instead.
 */
return new class extends Migration
{
    private const PROCEDURES = [
        'carotid-stenting', 'chronic-subdural-hematoma', 'intracranial-stenting', 'vertebral-artery-stenting',
        'dural-av-fistula', 'carotid-cavernous-fistula', 'spinal-angiography', 'vasospasm-treatment',
    ];

    private const PROCEDURE_KEYS = ['title', 'short', 'whatIs', 'whoFor', 'steps', 'risky', 'costFactors'];

    public function up(): void
    {
        $file = database_path('data/seed.json');
        if (! is_file($file)) {
            return;
        }
        $seed = json_decode((string) file_get_contents($file), true) ?: [];

        // Procedures: replace the edited fields, keep the page's FAQs and image.
        foreach ($seed['procedures'] ?? [] as $p) {
            if (! in_array($p['slug'], self::PROCEDURES, true)) {
                continue;
            }
            $row = DB::table('procedures')->where('slug', $p['slug'])->first();
            if (! $row) {
                continue;
            }
            $content = json_decode((string) $row->content, true) ?: [];
            foreach (self::PROCEDURE_KEYS as $k) {
                if (array_key_exists($k, $p['content'])) {
                    $content[$k] = $p['content'][$k];
                }
            }
            DB::table('procedures')->where('id', $row->id)->update(['content' => json_encode($content, JSON_UNESCAPED_UNICODE)]);
        }

        // Main clinic (first branch): hours and address.
        $branch = $seed['branches'][0] ?? null;
        $main = DB::table('branches')->orderBy('sort')->orderBy('id')->first();
        if ($branch && $main) {
            DB::table('branches')->where('id', $main->id)->update([
                'hours_ar' => $branch['hours_ar'],
                'hours_en' => $branch['hours_en'],
                'address_ar' => $branch['address_ar'],
                'address_en' => $branch['address_en'],
            ]);
        }

        // Settings fallbacks (used where no branch exists) and the second number.
        if ($branch) {
            foreach (['hours_ar', 'hours_en', 'address_ar', 'address_en'] as $k) {
                if (DB::table('settings')->where('k', $k)->where('v', '!=', '')->exists()) {
                    DB::table('settings')->where('k', $k)->update(['v' => $branch[$k]]);
                }
            }
        }
        if (! DB::table('settings')->where('k', 'phone2')->where('v', '!=', '')->exists()) {
            DB::table('settings')->updateOrInsert(['k' => 'phone2'], ['v' => '01226932140']);
        }

        // About: English titles (matched by their Arabic text), intro and the first section.
        foreach ($seed['about'] ?? [] as $a) {
            $q = DB::table('about')->where('kind', $a['kind']);
            if ($a['kind'] === 'credential') {
                $q->where('title_ar', $a['title_ar'])->update(['title_en' => $a['title_en']]);
            } elseif ($a['kind'] === 'intro') {
                $q->update(['body_en' => $a['body_en']]);
            } elseif ($a['kind'] === 'section' && $a['title_ar'] === 'نبذة عن الدكتور') {
                $q->where('title_ar', $a['title_ar'])->update(['title_en' => $a['title_en'], 'body_en' => $a['body_en']]);
            }
        }

        // Article: "brain" -> "cerebral" in the English title and first line.
        $art = DB::table('articles')->where('slug', 'what-is-brain-angiography')->first();
        if ($art) {
            DB::table('articles')->where('id', $art->id)->update([
                'title_en' => str_replace('Diagnostic brain angiography', 'Diagnostic cerebral angiography', (string) $art->title_en),
                'body_en' => str_replace('Diagnostic brain angiography', 'Diagnostic cerebral angiography', (string) $art->body_en),
            ]);
        }
    }

    public function down(): void
    {
        // Content edits are not reverted.
    }
};
