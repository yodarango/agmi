# Amazing Grace Ministries

The website uses React, Vite, Tailwind CSS, and a Go production server.

## Development

```sh
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). Vite serves the React frontend with hot reload.

## Production build

```sh
npm run build
go run .
```

Open http://localhost:5000. The Go server serves the built frontend from `dist`; run it from the project root. Set `PORT` to change the listening port. The frontend is client-rendered and requires JavaScript.

## Deploy

From a clone on `main`, run:

```sh
./deploy.sh "Describe the changes"
```

Like Bennana's deploy script, this stages **all** non-ignored changes, commits
them if necessary, fetches and merges `origin/main`, pushes `main`, and calls the
authenticated deployment service at `https://vps.shrood.app/deploy/agmi`. Review
the working tree before running it. It requires Git access to `origin`, Python 3,
curl, and the hosting dashboard password in `~/.config/vps-stats/password` (or
set `DEPLOY_PASSWORD_FILE` to its path). Transfer the password securely to each
authorized computer, restrict the file to its owner, and never commit it.
`.env` and `.env.*` are ignored except `.env.example`.

The service fetches the pushed revision into the separate clean checkout
`/Users/vps/repos/agmi-production` on the hosting Mac, builds the image, and
recreates only the `mac-agmi` app service listening on `127.0.0.1:5000`. It
refuses updates that would overwrite local modifications in that checkout.
An HTTP or health-check failure means deployment may not have completed; check
the dashboard and the public site before retrying. The older Linux/Nginx files
are not used by this deployment.

The giving button opens the ministry's provided Square payment link in a new tab. Confirm the donation destination and contact details when they change. Photos were sourced from the existing ministry website; confirm permission to reuse them. Go serves files relative to the project directory, so run the binary from the project root.

## Hosting on this Mac

The Mac deployment listens on `127.0.0.1:5000` behind the existing Cloudflare
Tunnel. For a manual build directly from the development checkout on this Mac,
run:

```sh
docker compose -f /Users/vps/repos/agmi/docker-compose.mac.yml up -d --build
curl -f http://127.0.0.1:5000/
```

For normal deployments from other computers, use `./deploy.sh` as described
above. A manual build uses the development checkout rather than the separate
production checkout. Docker's `unless-stopped`
restart policy restarts the existing container when Docker starts, unless it was
manually stopped. Docker Desktop and the tunnel are user-session services on this
Mac; after a reboot the `vps` user must log in, and recovery should be verified.
Preserve existing DNS records when making DNS changes, including any email
records. Verify the giving destination after changes to the payment link.