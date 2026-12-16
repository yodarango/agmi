FROM node:20-alpine AS frontend
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY index.html postcss.config.js tailwind.config.js vite.config.mjs ./
COPY src ./src
COPY public ./public
RUN npm run build

FROM golang:1.22-alpine AS backend
WORKDIR /app
COPY go.mod main.go ./
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o server .

FROM alpine:3.21
WORKDIR /app
COPY --from=backend /app/server ./server
COPY --from=frontend /app/dist ./dist
ENV PORT=8017
EXPOSE 8017
CMD ["./server"]