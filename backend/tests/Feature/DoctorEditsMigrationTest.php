<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/** The 20 Dec 2026 migration brings an already-filled live database in line with the doctor's edits. */
class DoctorEditsMigrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_updates_live_content_and_keeps_dashboard_extras(): void
    {
        // The migration reads database/data/seed.json, which `npm run build` writes; CI tests before building.
        if (! is_file(database_path('data/seed.json'))) {
            exec('cd '.escapeshellarg(base_path('..')).' && node scripts/seed-content.mjs 2>&1', $out, $code);
            $this->assertSame(0, $code, implode("\n", $out));
        }

        DB::table('procedures')->insert([
            'slug' => 'spinal-angiography', 'icon' => 'spinal', 'image' => 'uploads/x.webp', 'enabled' => true, 'sort' => 1,
            'content' => json_encode(['title' => ['ar' => 'قسطرة المخ والنخاع الشوكى التشخيصية', 'en' => 'Spinal Angiography'], 'faqs' => [['q' => ['ar' => 'س', 'en' => 'Q'], 'a' => ['ar' => 'ج', 'en' => 'A']]]], JSON_UNESCAPED_UNICODE),
        ]);
        DB::table('branches')->insert(['name_ar' => 'العيادة الرئيسية', 'hours_ar' => 'السبت إلى الخميس، 5 مساءً إلى 10 مساءً', 'hours_en' => 'Saturday to Thursday, 5 PM to 10 PM', 'phone' => '+20 100 753 3973', 'sort' => 1]);
        DB::table('about')->insert(['kind' => 'credential', 'title_ar' => 'أستاذ م. بكلية الطب، جامعة عين شمس', 'title_en' => 'Assistant Professor, Faculty of Medicine, Ain Shams University', 'sort' => 33]);
        DB::table('articles')->insert(['slug' => 'what-is-brain-angiography', 'title_ar' => 'x', 'title_en' => 'Diagnostic brain angiography: what actually happens?', 'body_en' => 'Diagnostic brain angiography is precise.', 'enabled' => true]);

        $migration = require database_path('migrations/2026_12_20_000000_apply_doctor_website_edits.php');
        $migration->up();

        $p = json_decode(DB::table('procedures')->where('slug', 'spinal-angiography')->value('content'), true);
        $this->assertSame('القسطرة التشخيصية والعلاجية على النخاع الشوكى', $p['title']['ar']);
        $this->assertNotEmpty($p['steps']['extra']['ar']);
        $this->assertCount(1, $p['faqs']);
        $this->assertSame('uploads/x.webp', DB::table('procedures')->where('slug', 'spinal-angiography')->value('image'));

        $b = DB::table('branches')->first();
        $this->assertSame('Sunday to Thursday, 7 PM to 10 PM', $b->hours_en);
        $this->assertStringContainsString('أسانسير', $b->address_ar);
        $this->assertSame('01226932140', DB::table('settings')->where('k', 'phone2')->value('v'));
        $this->assertSame('Associate Professor of Neurology at the Faculty of Medicine, Ain Shams University', DB::table('about')->value('title_en'));
        $this->assertSame('Diagnostic cerebral angiography: what actually happens?', DB::table('articles')->value('title_en'));
    }

    public function test_doctor_titles_are_synced_by_order(): void
    {
        if (! is_file(database_path('data/seed.json'))) {
            exec('cd '.escapeshellarg(base_path('..')).' && node scripts/seed-content.mjs 2>&1', $out, $code);
        }
        foreach (['دكتوراه طب المخ والأعصاب', 'استشارى أمراض المخ والأعصاب والعمود الفقرى', 'استشارى القسطرة المخية لعلاج جلطات ونزيف المخ', 'أستاذ مساعد بكلية الطب، جامعة عين شمس'] as $i => $t) {
            DB::table('about')->insert(['kind' => 'credential', 'title_ar' => $t, 'title_en' => 'old', 'sort' => 30 + $i]);
        }
        (require database_path('migrations/2026_12_20_000001_sync_doctor_titles.php'))->up();

        $rows = DB::table('about')->orderBy('sort')->get();
        $this->assertSame('إستشارى أمراض المخ والأعصاب والعمود الفقرى', $rows[1]->title_ar);
        $this->assertSame('Associate Professor of Neurology at the Faculty of Medicine, Ain Shams University', $rows[3]->title_en);
        $this->assertSame('أستاذ م. بكلية الطب، جامعة عين شمس', $rows[3]->title_ar);
    }
}
