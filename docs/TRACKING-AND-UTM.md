# Tracking: Meta Pixel, Conversions API and UTM links

Everything here is ready in the code with **empty placeholder IDs**. It switches on by itself once the accounts exist and the IDs are filled in.
No patient details are ever sent to Google or Meta: only the kind of event, the page, and technical data (IP, browser, Meta's own cookies).

> **Since 2026-12-29 the browser Pixel sends `PageView` only** (Pixel `2226963574841391`, built in; one saved in Settings wins).
> `ViewContent`, `Contact` and `Lead` are not sent to Meta from the browser, and the server copy stays off while `META_CAPI_TOKEN` is empty.
> The Meta columns below describe the earlier design.

## What is measured

| Visitor action | GA4 event | Meta Pixel (browser) | Conversions API (server) | Dashboard |
| --- | --- | --- | --- | --- |
| Opens any page | `page_view` | `PageView` | none | none |
| Opens a procedure page | `page_view` with `procedure` | `ViewContent` (`content_ids` = procedure slug) | none | none |
| Taps WhatsApp | `click_whatsapp` | `Contact` (`content_category: whatsapp`) | `Contact`, same `event_id` | Analytics: clicks |
| Taps call | `click_call` | `Contact` (`content_category: call`) | `Contact`, same `event_id` | Analytics: clicks |
| Taps the map | `click_map` | none | none | Analytics: clicks |
| Sends the booking form | `generate_lead` (`form: booking`) | `Lead` (`content_category: booking`) | `Lead`, same `event_id` | Inbox, with landing page and source |
| Sends the doctor referral form | `generate_lead` (`form: referral`) | `Lead` (`content_category: referral`) | `Lead`, same `event_id` | Inbox, with landing page and source |

The browser and the server send each `Lead` and `Contact` with the same `event_id`, so Meta counts it once even when both arrive,
and still counts it when an ad blocker stops the browser Pixel.

## Switching it on (when the accounts exist)

1. **Meta Business account → Events Manager → Connect data → Web → Meta Pixel.** Copy the Pixel ID (15 to 16 digits).
2. Dashboard → **Settings → Google and analytics → Meta Pixel**: paste the Pixel ID and save. The browser Pixel is live.
3. Events Manager → the Pixel → **Settings → Conversions API → Generate access token**. On the server, in `drayman-app/.env`:
   ```
   META_CAPI_TOKEN=<the token>
   META_TEST_EVENT_CODE=<code from Events Manager → Test events, e.g. TEST12345>
   ```
4. Open the site, tap WhatsApp and send a test booking. In **Events Manager → Test events** you should see `Lead` and `Contact`
   from both "Browser" and "Server", marked as deduplicated.
5. Empty `META_TEST_EVENT_CODE` in `.env` once it works.
6. In Events Manager → **Settings → Domain verification**, verify the site's domain, and under **Aggregated event measurement**
   put `Lead` first and `Contact` second.
7. Google: paste the GA4 Measurement ID (`G-…`) in the same Settings section. In GA4 → Admin → Events, mark `generate_lead` as a key event.

Placeholders: `META_PIXEL_ID`, `META_CAPI_TOKEN`, `META_TEST_EVENT_CODE` and `META_GRAPH_VERSION` are in `backend/.env.example`.
The Pixel ID in dashboard Settings wins over `META_PIXEL_ID` in `.env`.

Health ads note: Meta limits ad optimisation for health websites. Keep event names standard (`Lead`, `Contact`) and never add
the reason for the visit, the procedure the patient asked about, or any form text to an event. The code already follows this.

## UTM link rules

Every link we post or pay for carries UTM tags, so the dashboard and GA4 can tell which channel and which post brought each booking.

- **Lowercase only, words joined by hyphens, no spaces, no Arabic.** The site lowercases and hyphenates anyway, but keep links clean.
- Never put a patient's name, phone or condition in a link.
- Don't tag links between pages of our own site.

| Tag | What it says | Allowed values |
| --- | --- | --- |
| `utm_source` | where the link lives | `facebook`, `instagram`, `tiktok`, `youtube`, `google`, `whatsapp`, `snapchat`, `vezeeta`, `qr`, `email`, `doctor-referral`, `press` |
| `utm_medium` | what kind of placement | `paid-social` (ads), `organic-social` (posts, reels, stories), `bio` (profile link), `cpc` (Google Ads), `message` (WhatsApp messages and status), `print` (QR on printed items), `referral` (other websites, doctors), `organic` (Google Business profile), `email` |
| `utm_campaign` | `yyyy-mm_goal_topic` | goal: `awareness`, `traffic`, `leads`, `retarget`, `always-on`. Topic: the procedure or content theme, e.g. `brain-cath`, `stroke-signs`, `aneurysm`, `carotid` |
| `utm_content` | which creative | `reel-01`, `post-03`, `story-02`, `carousel-01`, `video-01`; add `-a` / `-b` for test versions |
| `utm_term` | audience (ads only) | e.g. `families-45plus`, `doctors`, `retarget-30d` |

Examples:

```
https://draymanel-sudany.com/?utm_source=instagram&utm_medium=bio&utm_campaign=always-on_profile
https://draymanel-sudany.com/procedures/acute-stroke?utm_source=facebook&utm_medium=organic-social&utm_campaign=2026-12_awareness_stroke-signs&utm_content=reel-01
https://draymanel-sudany.com/book?utm_source=facebook&utm_medium=paid-social&utm_campaign=2027-01_leads_brain-cath&utm_content=video-02-a&utm_term=families-45plus
https://draymanel-sudany.com/for-doctors?utm_source=qr&utm_medium=print&utm_campaign=always-on_referral-card
```

### Ready-made links

| Where | Link |
| --- | --- |
| Instagram bio | `/?utm_source=instagram&utm_medium=bio&utm_campaign=always-on_profile` |
| Facebook page button | `/book?utm_source=facebook&utm_medium=bio&utm_campaign=always-on_profile` |
| TikTok bio | `/?utm_source=tiktok&utm_medium=bio&utm_campaign=always-on_profile` |
| YouTube channel and video descriptions | `/?utm_source=youtube&utm_medium=organic-social&utm_campaign=always-on_video-description` |
| WhatsApp Business profile and catalog | `/?utm_source=whatsapp&utm_medium=message&utm_campaign=always-on_profile` |
| Google Business profile website | `/?utm_source=google&utm_medium=organic&utm_campaign=always-on_business-profile` |
| QR on business card | `/?utm_source=qr&utm_medium=print&utm_campaign=always-on_business-card` |
| QR on patient leaflets | `/before-your-visit?utm_source=qr&utm_medium=print&utm_campaign=always-on_leaflet` |
| QR on referral cards for doctors | `/for-doctors?utm_source=qr&utm_medium=print&utm_campaign=always-on_referral-card` |
| QR on waiting-room posters and roll-up | `/?utm_source=qr&utm_medium=print&utm_campaign=always-on_clinic-poster` |

Prefix each with the site address (`https://draymanel-sudany.com`) once the domain is live.

### Meta ads URL parameters

In Ads Manager → Ad → **Tracking → URL parameters**, paste once per ad and name campaigns, ad sets and ads by the rules above:

```
utm_source=facebook&utm_medium=paid-social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}
```

Ads that arrive with only Meta's `fbclid` or Google's `gclid` (no UTM tags) are still recorded as `facebook / paid-social` or `google / cpc`.

## Where to read the results

- **Dashboard → Inbox:** each booking or referral shows its landing page, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and `utm_term`.
- **Dashboard → Analytics:** WhatsApp, call and map taps by page.
- **GA4 → Reports → Acquisition → Traffic acquisition** (by session source / medium / campaign), and `generate_lead` key events.
- **Meta Events Manager** for Pixel and Conversions API health; **Ads Manager** for leads per ad.
