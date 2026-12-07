# Deploy from GitHub to Bluehost

Every merge into `main` publishes the site by itself (`.github/workflows/deploy.yml`). Nothing is uploaded by hand.
To publish again without a change, open **Actions → Deploy to Bluehost → Run workflow**.

## How it works

1. GitHub builds the React site and the Laravel app and runs the API tests.
2. It copies only the changed files to Bluehost over FTPS:
   - `build/bluehost/public_html/` → `~/draymanel-sudany/public_html/` (the domain's document root)
   - the Laravel app as one zip (`drayman-app.zip`, outside the web root). `public_html/deploy-unpack.php`, guarded by
     a one-time code written over FTP, unpacks it to `~/draymanel-sudany/drayman-app/` and keeps the server's `.env` and
     `storage/`. (Copying its ~16,000 files one by one made Bluehost drop the FTP connection.)
3. It writes a fresh random code to `drayman-app/storage/app/deploy.pending` over FTPS and calls
   `POST https://draymanel-sudany.com/deploy/finish` with the same code (`X-Deploy-Code`). The server deletes the file on
   the first attempt, then runs the database updates and clears Laravel's caches. There is no shared deploy token.

Files that exist only on the server are never touched: `drayman-app/.env`, logs, sessions, and `public_html/uploads`
(images uploaded from the dashboard).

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
| GitHub secret `FTP_PASSWORD` (server and user have defaults in the workflow) | GitHub → Settings → Secrets and variables → Actions | Hagar types it |
| First run: merge to `main`, or Actions → Deploy to Bluehost → Run workflow | GitHub | anyone |
| `https://draymanel-sudany.com/setup` once: tables, content, admin login. Creating the admin deletes `setup.open`, so the page closes | browser | Hagar |
| SSL active (free Let's Encrypt) | Bluehost → Websites → Security | Claude |

Passwords are typed by Hagar only, never pasted in chat. To open `/setup` again later (for example to add content after an
update), create the empty `setup.open` file again in File Manager; it closes as soon as an admin exists.
