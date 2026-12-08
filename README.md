# TIME DEBT — Next.js static site

A static-export Next.js landing page with the original TIME DEBT app preserved at `/app/`.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for hosting

### GitHub repository (project site)

For a repository named `time-debt-nextjs`, the site is published under
`https://USERNAME.github.io/time-debt-nextjs/`. Build with:

```bash
NEXT_PUBLIC_BASE_PATH=/time-debt-nextjs npm run build
```

The generated static site is in `out/`.

### Custom domain or GitHub user/organization site

For a domain served from its root, leave the base path empty:

```bash
npm run build
```

For a GitHub user/organization site, name the repository `USERNAME.github.io`.
The included workflow detects that repository name and uses an empty base path.

## Deploy with GitHub Actions

1. Push this project to the `main` branch of your GitHub repository.
2. Open **Repository → Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually from the Actions tab).

The workflow automatically uses `/<repository-name>` for project pages and an
empty base path for repositories named `USERNAME.github.io`. It publishes the
Next.js `out/` directory to GitHub Pages.

For a custom domain, configure the domain in GitHub Pages and use a root deployment.
The workflow recognizes GitHub user/organization site repositories; for a custom
domain on a project repository, edit the workflow's `NEXT_PUBLIC_BASE_PATH` value
to an empty string before deploying.

## Project layout

```text
.
├── public/
│   └── app/
│       └── index.html
├── src/
│   └── app/
│       ├── layout.js
│       ├── page.js
│       └── globals.css
├── .github/
│   └── workflows/
│       └── deploy.yml
├── next.config.js
├── package.json
└── README.md
```

The original HTML application is copied intact into `public/app/index.html`.
Its existing JavaScript, theme switching, daily accrual, payment history,
countdown, settings, reset, notifications, confetti, and `time-debt-v1`
localStorage data key are retained without a React rewrite.
