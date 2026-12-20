<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * The live About page still had older Arabic spellings of the doctor's titles («استشارى» without hamza,
 * «أستاذ مساعد»), so the 20 Dec migration could not match them by text. This one sets the credential rows,
 * in their order, to the titles in database/data/seed.json (Arabic as on his card, English from his edits).
 */
return new class extends Migration
{
    public function up(): void
    {
        $file = database_path('data/seed.json');
        if (! is_file($file)) {
            return;
        }
        $seed = json_decode((string) file_get_contents($file), true) ?: [];
        $titles = array_values(array_filter($seed['about'] ?? [], fn ($a) => $a['kind'] === 'credential'));
        $rows = DB::table('about')->where('kind', 'credential')->orderBy('sort')->orderBy('id')->get();
        if (count($rows) !== count($titles)) {
            return; // the list was edited in the dashboard: leave it alone
        }
        foreach ($rows as $i => $row) {
            DB::table('about')->where('id', $row->id)->update(['title_ar' => $titles[$i]['title_ar'], 'title_en' => $titles[$i]['title_en']]);
        }
    }

    public function down(): void
    {
    }
};
