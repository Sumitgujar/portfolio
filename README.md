# Sumit Gujar · DevOps & Cloud Engineering

A one-page Next.js portfolio with a browser-only terminal simulator, selectable diagrams and four case studies. The static export runs without a backend or a GitHub API token. It uses TypeScript, Tailwind CSS, Framer Motion, Lucide and React Icons. Space Grotesk, Inter and JetBrains Mono are served locally.

## Local development

Use Node.js 24 and npm. From this directory on Ubuntu run

```bash
npm ci
npm run dev:next
```

Open http://localhost:3000. Try typing `help`, `docker ps`, `kubectl get deployments` or `reset` in the simulated terminal. Use Up and Down to recall commands. Press Escape to shrink the expanded terminal. The simulator never executes commands on a host.

## Before sharing with recruiters

1. Replace `public/Sumit-Gujar-Resume.pdf` with the updated PDF under the same name. Confirm its LinkedIn URL ends in `sumit-gujar-318229289/`. The included copy has this link corrected. Confirm the experience dates and the Flask app description before public release.
2. Update profile copy in `app/page.tsx` and project links, skills, repositories and contact details in `app/content.ts`. Check project ownership and scope when changing a study into a deployment. Replace the social card at `public/social.png` if changing the title.
3. Set `SITE_URL` to the final HTTPS origin before building. Rebuild and redeploy after each change. The deployed copy includes an email address and a downloadable résumé.

## Configuration

All settings are optional. Copy `.env.example` to `.env` for local overrides.

| Variable | Role |
| --- | --- |
| SITE_URL | Absolute origin, including scheme, for canonical metadata, Open Graph, sitemap and robots. Defaults to the private preview origin. Use a root domain or subdomain without a path prefix. Set at build time. |
| PORT | Compose host port, default 8080. The container listens on 8080. |

Never put private keys in the site. The content and generated output are public to anyone with access to the deployment.

## Validation and static hosting

```bash
npm run lint
npm run typecheck
npm run build
npm test
python3 -m http.server 8080 --directory out --bind 127.0.0.1
```

Check http://127.0.0.1:8080 in a browser. The tests use Node’s built-in test runner and inspect the production output. To measure Lighthouse, use the Lighthouse panel in Chrome DevTools against the production build. Run both mobile and desktop audits with extensions disabled.

For a student project, Cloudflare Pages is a static hosting option. Choose its free plan if available for your account. Connect a Git repository containing this directory, choose the production branch, use Node 24, set the build command to `npm run build`, publish directory to `out` and set `SITE_URL` to the assigned origin. Verify the PDF, metadata and anchors after deployment. No database, cloud credentials or paid compute are required by the app. The export assumes the domain root.

## Docker Compose

```bash
docker compose up -d --build --wait
docker compose ps
curl -fsS http://127.0.0.1:8080/healthz -o /dev/null
docker compose down
```

The three-stage image installs dependencies, exports and tests the app, then serves static assets with unprivileged Nginx. The Compose port binds to loopback. Expose only through an appropriate TLS endpoint for remote use.

## Optional Kubernetes deployment with kind

Use a local Docker installation with kind and kubectl. Choose an unused cluster name. This creates a separate local cluster. Always check the current context before applying resources.

```bash
kind create cluster --name portfolio
docker compose build
kind load docker-image sumit-portfolio:1.0.0 --name portfolio
kubectl --context kind-portfolio create namespace portfolio
kubectl --context kind-portfolio -n portfolio apply -f k8s/portfolio.yaml
kubectl --context kind-portfolio -n portfolio rollout status deployment/portfolio
kubectl --context kind-portfolio -n portfolio port-forward service/portfolio 8081:80
```

Open http://127.0.0.1:8081. Stop forwarding with Ctrl+C. To remove only this disposable cluster, use `kind delete cluster --name portfolio`. For an existing remote cluster, first push the image to a registry that its nodes can pull from, use a new immutable tag or digest in the manifest and deploy in an approved namespace. Do not reuse a mutable tag across releases.

## Continuous integration

The workflow in `.github/workflows/ci.yml` runs on pushes and pull requests. Set the optional repository variable `SITE_URL` before running it. The workflow checks lint, types, build, static tests and Compose health, then compares the served PDF with the source file. It does not publish images or deploy to a cluster. See [ARCHITECTURE.md](ARCHITECTURE.md) for data flows, evidence and trade-offs.
