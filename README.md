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

The giving button currently links to the ministry's existing website rather than integrating a payment processor. **Before replacing the existing website at the same domain, change this link to a verified direct donation destination:** otherwise it will point back to the new giving page and create a loop. Confirm the donation destination and contact details before deployment. Photos were sourced from the existing ministry website; confirm permission to reuse them. Go serves files relative to the project directory, so run the binary from the project root.