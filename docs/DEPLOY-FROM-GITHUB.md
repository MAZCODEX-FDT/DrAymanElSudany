# Deploy from GitHub to Bluehost

Every merge into `main` publishes the site by itself (`.github/workflows/deploy.yml`). Nothing is uploaded by hand.
To publish again without a change, open **Actions → Deploy to Bluehost → Run workflow**.

## How it works

1. GitHub builds the React site and the Laravel app and runs the API tests.
2. It copies only the changed website files to `~/draymanel-sudany/public_html/` over FTPS.
3. It uploads the Laravel app as one zip (`~/draymanel-sudany/drayman-app.zip`) plus `deploy-cron.php`. Copying the app's
   ~20,000 files one by one made Bluehost drop the FTP connection.
4. A cPanel cron job runs `deploy-cron.php` every minute. When a new zip is there it unpacks it, keeps the server's
   `.env` and `storage/`, swaps it in as `drayman-app/`, runs the migrations and missing default content, and writes
   `deploy-status.json`. The workflow reads that file back over FTP and passes or fails with it.

GitHub never calls the website, so Bluehost's firewall (ModSecurity, which answers 406 to scripted POSTs) is not involved,
and no deploy token is needed. Files that exist only on the server are never touched: `drayman-app/.env`, logs, sessions,
and `public_html/uploads` (images uploaded from the dashboard).

## One-time setup

| Step | Where | Who |
| --- | --- | --- |
| Folder `draymanel-sudany/public_html` in the home folder, set as the document root of draymanel-sudany.com | cPanel → Domains → Manage | Claude |
| PHP 8.3+ for draymanel-sudany.com | cPanel → MultiPHP Manager | Claude |
| MySQL database + user (all privileges) | cPanel → MySQL Database Wizard | Hagar types the password |
| FTP account whose home is `draymanel-sudany` (it can't reach the other sites) | cPanel → FTP Accounts | Hagar types the password |
| `draymanel-sudany/drayman-app/.env` from `backend/.env.example` (DB name + user filled in) | cPanel → File Manager | Claude |
| `DB_PASSWORD` in that `.env` | cPanel → File Manager → Edit | Hagar types it |
| Empty file `draymanel-sudany/drayman-app/storage/app/setup.open` (opens `/setup` once) | cPanel → File Manager | Claude |
| Cron job, every minute: `/opt/cpanel/ea-php85/root/usr/bin/php -q /home1/zobblamy/draymanel-sudany/deploy-cron.php` | cPanel → Cron Jobs | Claude |
| GitHub secret `FTP_PASSWORD` (server and user have defaults in the workflow) | GitHub → Settings → Secrets and variables → Actions | Hagar types it |
| First run: merge to `main`, or Actions → Deploy to Bluehost → Run workflow | GitHub | anyone |
| `https://draymanel-sudany.com/setup` once: tables, content, admin login. Creating the admin deletes `setup.open`, so the page closes | browser | Hagar |
| SSL active (free Let's Encrypt) | Bluehost → Websites → Security | Claude |

Passwords are typed by Hagar only, never pasted in chat. To open `/setup` again later (for example to add content after an
update), create the empty `setup.open` file again in File Manager; it closes as soon as an admin exists.
