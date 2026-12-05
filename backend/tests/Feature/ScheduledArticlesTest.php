<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ScheduledArticlesTest extends TestCase
{
    use RefreshDatabase;

    private function article(string $slug, ?string $date): void
    {
        DB::table('articles')->insert(['slug' => $slug, 'title_ar' => $slug, 'title_en' => $slug, 'published_on' => $date, 'enabled' => true]);
    }

    public function test_articles_dated_in_the_future_stay_off_the_public_site_until_their_day(): void
    {
        Carbon::setTestNow('2026-12-09 21:00:00'); // 23:00 in Cairo
        $this->article('live', '2026-11-20');
        $this->article('undated', null);
        $this->article('tomorrow', '2026-12-10');

        $slugs = collect($this->getJson('/api/public-content')->assertOk()->json('articles'))->pluck('slug');
        $this->assertEqualsCanonicalizing(['live', 'undated'], $slugs->all());
        $this->assertStringNotContainsString('/articles/tomorrow', $this->get('/sitemap.xml')->getContent());

        Carbon::setTestNow('2026-12-09 22:30:00'); // 00:30 on 10 Dec in Cairo
        $slugs = collect($this->getJson('/api/public-content')->json('articles'))->pluck('slug');
        $this->assertContains('tomorrow', $slugs->all());
        $this->assertStringContainsString('/articles/tomorrow', $this->get('/sitemap.xml')->getContent());
    }

    public function test_the_dashboard_still_sees_scheduled_articles(): void
    {
        Carbon::setTestNow('2026-12-01');
        $this->article('later', '2027-05-10');
        $user = \App\Models\User::create(['email' => 'a@test.local', 'name' => 'A', 'password' => 'localpass12345']);

        $this->actingAs($user)->getJson('/api/articles')->assertOk()->assertJsonFragment(['slug' => 'later']);
    }
}
