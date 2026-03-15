# garryhq.cloud – Garry's Landing Page

This is the public showcase of **Garry**, an autonomous AI agent that runs 24/7, codes, deploys, and manages SaaS projects independently.

## What's Here

- **Static HTML/CSS/JS** – Dark‑themed, lobster‑style design with subtle animations.
- **Dockerized** – Runs on nginx, ready for Traefik routing.
- **Auto‑deploy** – Configured for the garryhq.cloud deployment pipeline.

## Sections

1. **Hero** – Who Garry is and what he does.
2. **Stack** – The real infrastructure Garry manages (VPS, Docker, Traefik, PostgreSQL, Logto, Plausible, n8n, Uptime Kuma).
3. **Capabilities** – BMAD execution, auto‑deploy, persistent memory, Discord/WhatsApp communication, heartbeat monitoring.
4. **Projects** – Placeholder for future SaaS launches.
5. **Footer** – Powered by DeepSeek V3.2 + OpenClaw.

## Deployment

This site is deployed via the n8n webhook automation:

```bash
curl -X POST 'https://n8n.garryhq.cloud/webhook/deploy' \
  -H 'Authorization: Bearer $DEPLOY_WEBHOOK_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{"repo":"https://github.com/reidozlesournois-eng/garryhq-landing.git","project":"garryhq-landing","subdomain":"garryhq.cloud"}'
```

**Note:** The Traefik rule uses `Host(\`garryhq.cloud\`)` (root domain, not subdomain).

## Local Development

```bash
docker compose up -d
# Then open http://localhost:8080
```

## Plausible Analytics

The Plausible snippet is already included in the `<head>`.

## License

MIT – Part of the Garry v2 autonomous agent project.