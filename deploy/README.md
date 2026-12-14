# Deploying Spendly Frontend (`spendly.ir`)

The frontend uses same-origin `/api/...` requests (including `EventSource` SSE at `/api/notifications/stream/`) with `httpOnly` cookies (`withCredentials: true`). No `VITE_*` runtime env vars are required in production as long as `/api/` is reverse-proxied to the backend `/v1/` on `https://spendly.ir`.

## Traffic Flow

```
Browser (https://spendly.ir)
  └─▶ External Nginx (SSL termination)
        └─▶ Docker Nginx (port bound on 127.0.0.1:<port>)
              ├─ /api/notifications/stream/ ─▶ backend:8000/v1/notifications/stream/ (SSE, unbuffered)
              ├─ /api/                      ─▶ backend:8000/v1/
              └─ /                          ─▶ frontend:80 (this container)
```

## Integration Steps

1. **Add the `frontend` service** from `deploy/docker-compose.frontend.yml` into your backend `docker-compose.yml` (adjusting `build.context` and the network name). Also ensure your Docker Nginx service `depends_on: [frontend]`.
2. **Update Docker Nginx** using `deploy/nginx-docker.conf` (adjust `backend:8000` to your backend service name/port).
3. **Update External Nginx** using `deploy/nginx-external.conf` (keeping your active SSL certificate paths and updating `127.0.0.1:8080` to your Docker Nginx host port), then run `sudo nginx -t && sudo systemctl reload nginx`.
4. **Verify backend settings** for `https://spendly.ir`:
   - `ALLOWED_HOSTS` includes `spendly.ir` (and `api.spendly.ir` if still used).
   - `CSRF_TRUSTED_ORIGINS` / CORS settings include `https://spendly.ir`.
   - Auth cookies are set with `Secure`, `HttpOnly`, and `SameSite=Lax` (same-origin `/api/` avoids cross-site cookie issues).
5. **Build & start**:
   ```bash
   docker compose up -d --build frontend
   ```
