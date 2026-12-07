# Launch on Bluehost: checklist

Deploys run from GitHub on every merge into main: see `docs/DEPLOY-FROM-GITHUB.md`. This page covers what the README leaves out:
domain, SSL, weekly backups, and the checks before and after the site goes live. Planned launch: **10 January 2027** (plan task WE8).

Everything here needs the Bluehost account login. Nothing in it needs code changes.

## 1. Before launch day

| Step | Where | Done when |
| --- | --- | --- |
| Domain `draymanel-sudany.com` bought or confirmed, and pointed at the hosting | Bluehost → Domains | `https://draymanel-sudany.com` shows the Bluehost placeholder page |
| PHP 8.3 or newer for the domain | cPanel → MultiPHP Manager | `php -v` (SSH) or the manager shows 8.3+ |
| Email `info@draymanel-sudany.com` created | Bluehost → Email | test mail sent and received |
| MySQL database + user with all privileges | cPanel → MySQL Databases | names written in the team password manager, not in chat |
| Approved address, phone, WhatsApp number and hours | from the clinic | same text as the Google Business profile |

## 2. Upload and setup

Follow README steps 1–6 (build the two zips, upload, fill `drayman-app/.env`, open `/setup?token=…`, create the admin,
**then empty `CLINIC_SETUP_TOKEN`**).

## 3. SSL (HTTPS)

Bluehost gives a free Let's Encrypt certificate and turns it on automatically for a domain on the account once the domain
points at the hosting. It can take a few hours after the DNS change.

1. Bluehost → Websites → *Manage* on the site → **Security** → check that the free SSL shows **Active**.
   (On plans that still show plain cPanel: cPanel → **SSL/TLS Status** → *Run AutoSSL*.)
2. Open `http://draymanel-sudany.com`: it must jump to `https://`. `public_html/.htaccess` from the build already forces HTTPS,
   so if it does not, the certificate is not active yet.
3. Set `APP_URL=https://draymanel-sudany.com` in `drayman-app/.env` and keep `SESSION_SECURE_COOKIE=true`.

## 4. Weekly backup

Bluehost's own backups are not guaranteed on every plan, so keep our own copy.

1. In the home folder create `backups/` (next to `public_html`, not inside it).
2. Create `~/backup.sh`:

   ```bash
   #!/bin/bash
   # Weekly backup: database + uploaded images + .env. Keeps the last 8 weeks.
   set -e
   D=$(date +%F)
   cd ~/backups
   mysqldump --defaults-extra-file=~/.my.cnf --single-transaction DB_NAME | gzip > "db-$D.sql.gz"
   tar -czf "uploads-$D.tar.gz" -C ~/public_html uploads
   cp ~/drayman-app/.env "env-$D.txt"
   ls -1t db-*.sql.gz      | tail -n +9 | xargs -r rm --
   ls -1t uploads-*.tar.gz | tail -n +9 | xargs -r rm --
   ls -1t env-*.txt        | tail -n +9 | xargs -r rm --
   ```

   Replace `DB_NAME`. Put the database user and password in `~/.my.cnf` (permissions `600`):

   ```ini
   [client]
   user=DB_USER
   password=DB_PASSWORD
   ```

3. `chmod 700 ~/backup.sh`, then cPanel → **Cron Jobs** → *Once per week* → command `~/backup.sh`.
4. Once a month, download the newest three files to the agency Drive folder (`06 Website/backups`).
5. Restore test, once before launch: import the newest `db-*.sql.gz` into an empty test database (cPanel → phpMyAdmin → Import)
   and check the tables are there.

## 5. Launch day checks

- [ ] Home, About, every procedure page, FAQ, articles, For doctors, Contact, `/privacy`, `/terms` open over HTTPS with no errors.
- [ ] Booking form and doctors' referral form open WhatsApp to the clinic number with the typed details (they are not saved in the dashboard).
- [ ] WhatsApp and call buttons open the right number.
- [ ] Tested on 3 phones: one iPhone (Safari), one Android (Chrome), one older/small Android.
- [ ] Page speed: PageSpeed Insights, mobile score noted in the monthly report.
- [ ] Google Search Console verified and `https://draymanel-sudany.com/sitemap.xml` submitted (README step 7).
- [ ] Meta Pixel ID and GA4 ID in dashboard Settings; a test booking shows as `Lead` in Meta Events Manager (README step 9).
- [ ] Doctor's written approval of the site (plan task MG2) saved in the client folder.

## 6. After launch

- Updates: upload the two new zips (keep `drayman-app/.env` and `public_html/uploads`), then `/setup` again or `php artisan migrate --force`.
- One named person owns the site after launch (content edits in the dashboard, monthly backup download, renewal dates).
  Domain and hosting renewal dates go in the team calendar.
