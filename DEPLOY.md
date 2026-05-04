# Deploying XGEN Academy

The unified app has two parts that need to live somewhere:

1. **Static frontend** — the contents of `dist/` after `npm run build`. Drag-and-drop into Hostinger.
2. **PocketBase** — a single Go binary + a `pb_data/` directory + a `pb_hooks/` directory. Runs as one process on any small server.

Both have to be reachable from the user's browser over HTTPS in production.

---

## 1. Host PocketBase publicly

You need PocketBase listening on a public hostname, ideally `pb.xgened.email`. Cheapest options that work:

- **Hostinger VPS** (~$3–5/mo). You already have Hostinger.
- **fly.io** free tier. Lightweight, single-binary fits.
- **DigitalOcean droplet** ($4/mo).
- **Railway / Render** — also fine.

### On the chosen host

```bash
# 1. install Caddy (gives you free TLS via Let's Encrypt)
sudo apt update && sudo apt install -y caddy

# 2. drop the PocketBase binary somewhere
mkdir -p /opt/pocketbase && cd /opt/pocketbase
# copy the same binary you have locally (Linux x64 build from pocketbase.io)
# or: curl -LO https://github.com/pocketbase/pocketbase/releases/download/vX.Y.Z/pocketbase_X.Y.Z_linux_amd64.zip && unzip ...
chmod +x pocketbase

# 3. copy your local pb_data and pb_hooks here so collections + hooks come with you
#    (scp from local: scp -r pocketbase-local/pb_data root@pb.xgened.email:/opt/pocketbase/)
#    (scp -r pocketbase-local/pb_hooks root@pb.xgened.email:/opt/pocketbase/)

# 4. systemd unit so it auto-restarts
sudo tee /etc/systemd/system/pocketbase.service <<'EOF'
[Unit]
Description=PocketBase
After=network.target

[Service]
Type=simple
WorkingDirectory=/opt/pocketbase
ExecStart=/opt/pocketbase/pocketbase serve --http=127.0.0.1:8090
Restart=on-failure
LimitNOFILE=4096

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable --now pocketbase

# 5. Caddyfile — handles TLS + reverse proxy to PB
sudo tee /etc/caddy/Caddyfile <<'EOF'
pb.xgened.email {
    reverse_proxy 127.0.0.1:8090
}
EOF
sudo systemctl reload caddy
```

Point the `pb` A-record in your DNS at the server's IP. Caddy auto-issues a Let's Encrypt cert on first request.

### Configure SMTP (so emails actually send)

1. Open `https://pb.xgened.email/_/` in your browser
2. Log in with your superuser (`admin@xgened.email` / your password)
3. Settings → Mail → SMTP → enter Gmail / Resend / Mailgun / SendGrid creds
4. Click "Send test email" to verify

The notification hooks in `pb_hooks/notify.pb.js` will start actually delivering instead of logging.

---

## 2. Build and deploy the frontend

```bash
# Tell the build where production PocketBase lives
VITE_PB_URL=https://pb.xgened.email \
VITE_ADMIN_EMAILS=admin@xgened.email,chris@circlem-inc.com \
npm run build
```

This produces a `dist/` folder. Upload everything inside it to your Hostinger document root (typically `public_html/`). FTP, the Hostinger File Manager, or `rsync` all work.

`dist/` is the *only* thing that goes to Hostinger. PocketBase lives elsewhere.

---

## 3. Sunset the old subdomains

Add 301 redirects so old links stop breaking:

| From | To |
|---|---|
| `https://hub.xgened.email/*` | `https://xgened.email/hub/$1` |
| `https://qr.xgened.email` | `https://xgened.email/qr` |
| `https://ase.xgened.email` | `https://xgened.email/ase` |

Hostinger's DNS panel or `.htaccess` per-subdomain works; if you control DNS, simplest is:
```
Redirect 301 / https://xgened.email/hub/
```
in each subdomain's `public_html/.htaccess`.

You can also tear down the old Horizons projects entirely once the redirects are in place.

---

## 4. Smoke test after deploy

1. Open `https://xgened.email` — homepage should look identical to the dev server, no 404s, no console errors.
2. Submit `/contact` — within seconds, your `notifications_email` inbox should receive a notification.
3. Open `https://xgened.email/admin-login` → log in → Applications tab loads → Site content tab loads.
4. Edit a Site content row → save → refresh public page → change is visible.
5. Open `https://pb.xgened.email/_/` → Settings → Logs — confirm hooks fire on form submit.

---

## Rolling back

Every change is a commit. If a deploy goes sideways:

```bash
git log --oneline                    # find the last good commit
git checkout <sha>                    # check it out
VITE_PB_URL=... npm run build         # rebuild
# upload dist/ again
```

PocketBase data is in `pb_data/data.db` — back it up before risky migrations:

```bash
ssh root@pb.xgened.email "sqlite3 /opt/pocketbase/pb_data/data.db '.backup /tmp/pb-backup-$(date +%F).db'"
scp root@pb.xgened.email:/tmp/pb-backup-*.db ./backups/
```

---

## Cost ballpark

- Hostinger plan you already have (frontend hosting): $0 incremental
- PocketBase host: $3–5/month
- SMTP: free tier on most providers covers thousands of emails/month
- Domain + DNS: already yours

Total: under $10/month for everything, no per-user fees, no vendor lock-in.
