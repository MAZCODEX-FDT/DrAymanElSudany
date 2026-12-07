# Deploy from GitHub to Bluehost

Every merge into `main` publishes the site by itself (`.github/workflows/deploy.yml`). Nothing is uploaded by hand.
To publish again without a change, open **Actions → Deploy to Bluehost → Run workflow**.

## How it works

1. GitHub builds the React site and the Laravel app and runs the API tests.
2. It copies only the changed files to Bluehost over FTPS:
   - `build/bluehost/public_html/` → `~/draymanel-sudany/public_html/` (the domain's document root)
   - `build/bluehost/drayman-app/` → `~/draymanel-sudany/drayman-app/` (outside the web root)
3. It calls `POST https://draymanel-sudany.com/deploy/finish` with the deploy token, which runs the database updates and
   clears Laravel's caches.

Files that exist only on the server are never touched: `drayman-app/.env`, logs, sessions, and `public_html/uploads`
(images uploaded from the dashboard).

## One-time setup

| Step | Where | Who |
| --- | --- | --- |
| Folder `draymanel-sudany/public_html` in the home folder, set as the document root of draymanel-sudany.com | cPanel → Domains → Manage | Claude |
| PHP 8.3+ for draymanel-sudany.com | cPanel → MultiPHP Manager | Claude |
| MySQL database + user (all privileges) | cPanel → MySQL Database Wizard | Hagar types the password |
| FTP account whose home is `draymanel-sudany` (it can't reach the other sites) | cPanel → FTP Accounts | Hagar types the password |
| `draymanel-sudany/drayman-app/.env` from `backend/.env.example`: DB name/user/password, `CLINIC_SETUP_TOKEN`, `CLINIC_DEPLOY_TOKEN` | cPanel → File Manager → Edit | Hagar types the passwords and tokens |
| GitHub secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `CLINIC_DEPLOY_TOKEN` | GitHub → Settings → Secrets and variables → Actions | Hagar |
| First run: Actions → Deploy to Bluehost → Run workflow | GitHub | anyone |
| `https://draymanel-sudany.com/setup?token=…` once: tables, content, admin login; then empty `CLINIC_SETUP_TOKEN` | browser | Hagar |
| SSL active (free Let's Encrypt) | Bluehost → Websites → Security | Claude |

Tokens: long random strings (32+ characters), for example from a password manager's generator. Never paste them in chat.
