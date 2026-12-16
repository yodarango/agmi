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

Open http://localhost:8080. The Go server serves the built frontend from `dist`; run it from the project root. Set `PORT` to change the listening port. The frontend is client-rendered and requires JavaScript.

## Deploy

Run `./deploy.sh` from the project directory. It syncs the local working tree to the dedicated `/var/www/repos/agmi/app` directory and builds and starts the isolated `agmi` Docker Compose project over SSH. It does not commit or push changes. The service listens on `127.0.0.1:8017` behind Nginx at `https://tmp.danielrangel.net`. `SSH_TARGET` can override the default SSH destination. The script requires SSH access, rsync, Docker Compose and curl on the server. The synced directory is managed by the script: files not present locally are deleted on deployment. The initial HTTP Nginx configuration is in `deploy/nginx.conf`; Certbot adds the HTTPS configuration on the server.

The giving button currently links to the ministry's existing website rather than integrating a payment processor. **Before replacing the existing website at the same domain, change this link to a verified direct donation destination:** otherwise it will point back to the new giving page and create a loop. Confirm the donation destination and contact details before deployment. Photos were sourced from the existing ministry website; confirm permission to reuse them. Go serves files relative to the project directory, so run the binary from the project root.