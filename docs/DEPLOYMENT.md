# Deployment and Development Guide

## 1. Overview

This document describes the procedures required to install, configure, execute, build, and deploy the Personal Portfolio website.

The project uses Astro and is hosted exclusively through **GitHub Pages**.

The deployment process is fully automated using **GitHub Actions**. Whenever a commit is pushed to the `main` branch, the configured workflow automatically builds the application and publishes the resulting static website.

The deployment infrastructure consists of:

- **GitHub:** Source code repository and version control.
- **GitHub Actions:** Automated build and deployment orchestration.
- **Astro:** Static site generation.
- **GitHub Pages:** Production hosting.

No external hosting provider, dedicated application server, or database is required.

---

## 2. Production Environment

The official repository and production URL are:

| Parameter | Value |
|---|---|
| Repository | `pedro-valente10/pedro-valente10.github.io` |
| Repository URL | https://github.com/pedro-valente10/pedro-valente10.github.io |
| Hosting Platform | GitHub Pages |
| Production URL | https://pedro-valente10.github.io/ |
| Production Branch | `main` |
| Deployment Workflow | `.github/workflows/deploy.yml` |
| Deployment Method | GitHub Actions |

The repository follows GitHub's special user-site naming convention (`username.github.io`).

Consequently, the website is served directly from the root of the domain, without an additional repository path.

---

## 3. Prerequisites

Before starting development, ensure that the following tools are installed.

| Tool | Purpose |
|---|---|
| Node.js 22 | JavaScript runtime. |
| npm | Dependency management. |
| Git | Version control. |
| Visual Studio Code | Development environment. |
| GitHub Account | Repository and deployment management. |

### 3.1 Verify Node.js and npm

Check the installed versions:

```bash
node --version
npm --version
```

The local development environment should use Node.js 22 to remain consistent with the deployment workflow.

### 3.2 Verify Git

```bash
git --version
```

---

## 4. Local Installation

### 4.1 Clone the Repository

```bash
git clone https://github.com/pedro-valente10/pedro-valente10.github.io.git
```

Navigate to the project directory:

```bash
cd pedro-valente10.github.io
```

Open the project in Visual Studio Code:

```bash
code .
```

### 4.2 Install Dependencies

The repository includes a `package-lock.json` file.

Install dependencies using:

```bash
npm ci
```

This command installs the exact dependency versions recorded in the lockfile.

When adding or updating dependencies, use npm and commit the updated `package-lock.json`.

### 4.3 Environment Variables

The current application does not require environment variables for its core functionality.

If future integrations require configuration, document the required variables and provide an appropriate `.env.example` file.

Never commit private credentials or expose secret values through client-side code.

---

## 5. Local Development

Start the Astro development server:

```bash
npm run dev
```

Astro will provide a local development URL, usually:

```text
http://localhost:4321
```

Open the displayed URL in a browser.

The development server automatically detects source changes and refreshes the application.

### 5.1 Available npm Commands

The current `package.json` defines the following scripts:

| Command | Description |
|---|---|
| `npm run dev` | Starts the local development server. |
| `npm run build` | Generates the production build. |
| `npm run preview` | Previews the production build locally. |

Do not assume additional commands such as `npm run lint`, `npm run check`, or `npm run test` are available until their corresponding scripts and dependencies have been configured.

---

## 6. Production Build

The production build is generated using:

```bash
npm run build
```

Astro compiles the application and generates the static website inside:

```text
dist/
```

The `dist/` directory contains the generated HTML, CSS, JavaScript, and other static assets required to serve the website.

### 6.1 Local Production Preview

After a successful build, execute:

```bash
npm run preview
```

Review the generated application before publishing changes.

Recommended verification:

- Page rendering.
- Navigation and internal links.
- Responsive behavior.
- Image loading.
- Interactive components.
- Asset paths.
- Browser console errors.

The `dist/` directory is generated output and should not be edited manually.

---

## 7. GitHub Pages Configuration

GitHub Pages is the only production hosting platform used by this project.

### 7.1 Repository Configuration

GitHub Pages must use GitHub Actions as its publishing source.

Configuration path:

1. Open the project repository on GitHub.
2. Navigate to **Settings**.
3. Select **Pages**.
4. Under **Build and deployment**, locate **Source**.
5. Select **GitHub Actions**.

The deployment workflow is responsible for building and publishing the application.

Do not configure deployment from a repository branch or manually upload the `dist/` directory.

### 7.2 Astro Configuration

The file `astro.config.mjs` defines the production URL:

```javascript
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://pedro-valente10.github.io",
  integrations: [react()],
});
```

The `site` property establishes the website's canonical origin and is used by Astro for URL generation.

No `base` property is required because the repository is named `pedro-valente10.github.io` and the website is served from the domain root.

If the repository is ever renamed or the hosting URL changes, review this configuration and all affected links.

---

## 8. Automated Deployment Workflow

The deployment process is defined in:

```text
.github/
└── workflows/
    └── deploy.yml
```

This workflow is the single source of truth for production deployment.

### 8.1 Workflow Triggers

The workflow executes in two situations:

**Automatic deployment**

Whenever changes are pushed to the `main` branch.

**Manual deployment**

When the workflow is manually triggered through the GitHub Actions interface using `workflow_dispatch`.

Changes pushed to other branches do not automatically publish a production deployment.

### 8.2 Workflow Configuration

The current workflow is:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout your repository using git
        uses: actions/checkout@v4

      - name: Install, build, and upload your site
        uses: withastro/action@v3
        with:
          node-version: 22

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}

    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### 8.3 Workflow Permissions

The workflow defines the following permissions:

| Permission | Purpose |
|---|---|
| `contents: read` | Allows the workflow to read the repository contents. |
| `pages: write` | Allows deployment to GitHub Pages. |
| `id-token: write` | Allows the deployment process to obtain the required OIDC identity token. |

These permissions provide the required access for the configured deployment process.

### 8.4 Build Job

The `build` job is responsible for preparing the website.

Its execution consists of:

1. Starting an Ubuntu runner.
2. Checking out the repository.
3. Setting up Node.js 22.
4. Installing project dependencies.
5. Running the Astro production build.
6. Uploading the generated static website as a GitHub Pages artifact.

The action `withastro/action@v3` automates the Astro build process and recognizes the package manager through the repository's lockfile.

Since the project includes `package-lock.json`, npm is used for dependency installation.

The generated website is prepared for deployment without requiring a manually configured build job.

### 8.5 Deploy Job

The `deploy` job runs only after the successful completion of the `build` job.

The dependency is established through:

```yaml
needs: build
```

The deployment job:

1. Starts a separate Ubuntu runner.
2. Uses the `github-pages` deployment environment.
3. Retrieves the artifact produced by the build job.
4. Publishes the website using `actions/deploy-pages@v4`.
5. Exposes the resulting deployment URL through `steps.deployment.outputs.page_url`.

The production deployment is therefore dependent on a successful build.

If the build job fails, the deploy job does not execute.

---

## 9. Deployment Lifecycle

The complete production workflow follows this sequence:

```text
DEVELOPER
    |
    v
LOCAL DEVELOPMENT
    |
    v
GIT COMMIT
    |
    v
PUSH TO MAIN
    |
    v
GITHUB REPOSITORY
    |
    v
GITHUB ACTIONS
    |
    v
BUILD JOB
    |
    +--> CHECKOUT REPOSITORY
    |
    +--> INSTALL DEPENDENCIES
    |
    +--> ASTRO BUILD
    |
    +--> UPLOAD PAGES ARTIFACT
    |
    v
DEPLOY JOB
    |
    +--> RETRIEVE ARTIFACT
    |
    +--> DEPLOY TO GITHUB PAGES
    |
    v
PRODUCTION WEBSITE
    |
    v
https://pedro-valente10.github.io/
```

The process is automated from the moment changes are pushed to the production branch.

No manual build, file transfer, or separate hosting configuration is required for each deployment.

---

## 10. Publishing Changes

The recommended development and publication process is:

### Step 1 — Implement Changes

Modify the application locally using Visual Studio Code.

### Step 2 — Test Locally

Start the development server:

```bash
npm run dev
```

Review the affected pages and functionality.

### Step 3 — Validate the Production Build

Execute:

```bash
npm run build
```

Ensure that Astro successfully generates the production output.

### Step 4 — Commit Changes

```bash
git add .

git commit -m "feat: update portfolio"
```

Use descriptive commit messages.

Recommended prefixes:

- `feat:` New functionality.
- `fix:` Bug fixes.
- `docs:` Documentation changes.
- `style:` Styling changes.
- `refactor:` Code restructuring.
- `chore:` Maintenance changes.

### Step 5 — Push to GitHub

```bash
git push origin main
```

### Step 6 — Monitor Deployment

Open the repository's **Actions** tab.

Locate the workflow named:

`Deploy to GitHub Pages`

Verify that both jobs complete successfully:

- `build`
- `deploy`

Once deployment succeeds, the updated website will be available at:

https://pedro-valente10.github.io/

---

## 11. Manual Deployment

The workflow also supports manual execution.

To trigger it:

1. Open the GitHub repository.
2. Navigate to **Actions**.
3. Select `Deploy to GitHub Pages`.
4. Click **Run workflow**.
5. Select the `main` branch.
6. Confirm the execution.

The same build and deployment jobs are executed.

Manual execution does not require pushing a new commit.

---

## 12. Production Verification

After deployment, verify that the website is functioning correctly.

### Availability

- [ ] The production URL is accessible.
- [ ] HTTPS is enabled.
- [ ] The homepage loads successfully.
- [ ] Internal routes work correctly.

### Functionality

- [ ] Navigation works.
- [ ] Interactive components behave correctly.
- [ ] External links are accessible.
- [ ] Images and other assets load correctly.
- [ ] No unexpected browser console errors exist.

### Visual Quality

- [ ] Desktop layout is correct.
- [ ] Mobile layout is correct.
- [ ] Typography and styling are consistent.
- [ ] No unintended horizontal overflow exists.

### Deployment

- [ ] The GitHub Actions build job succeeded.
- [ ] The deploy job succeeded.
- [ ] The published website reflects the latest changes.

---

## 13. Troubleshooting

### 13.1 Build Job Failure

If the `build` job fails:

1. Open the failed workflow execution.
2. Inspect the build job logs.
3. Check whether dependency installation completed successfully.
4. Verify the package configuration and lockfile.
5. Run `npm run build` locally.
6. Correct the identified issue and push a new commit.

### 13.2 Deploy Job Failure

If the `deploy` job fails:

1. Open the workflow execution.
2. Inspect the deploy job logs.
3. Verify the repository's GitHub Pages configuration.
4. Confirm that GitHub Actions is selected as the publishing source.
5. Check the workflow permissions.
6. Verify that the build job generated and uploaded the deployment artifact.

### 13.3 Website Returns 404

Verify:

- The GitHub Pages deployment completed successfully.
- The repository is named `pedro-valente10.github.io`.
- The Astro `site` property contains the correct production URL.
- No unnecessary `base` property has been introduced.
- The generated homepage exists in the production artifact.

### 13.4 Changes Are Not Visible

If the deployment succeeds but previous content remains visible:

1. Confirm that the correct commit was pushed to `main`.
2. Verify the latest workflow execution.
3. Check that the deploy job completed successfully.
4. Reload the browser without using the cached page.
5. Verify the published assets.

---

## 14. Security and Maintenance

The application is a static website and does not maintain its own backend infrastructure.

Nevertheless, the following practices should be maintained:

- Never commit private credentials.
- Never expose secret API keys in client-side code.
- Keep dependencies and the lockfile synchronized.
- Review third-party packages before introducing them.
- Avoid including confidential information in public content.
- Maintain the minimum required GitHub Actions permissions.
- Review workflow changes before merging them into `main.

The `dist/` directory is generated during the build and should not be manually committed as the deployment source.

---

## 15. Official References

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Pages Publishing Sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Astro — Deploy to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [withastro/action](https://github.com/withastro/action)
- [actions/deploy-pages](https://github.com/actions/deploy-pages)

---

## 16. Related Documentation

- `ARCHITECTURE.md` — Software architecture and technical organization.
- `CONTENT_GUIDE.md` — Content structure and publishing conventions.

---

**Document Status:** Initial Deployment Specification  
**Project:** Pedro Valente Personal Portfolio  
**Hosting:** GitHub Pages  
**Deployment Automation:** GitHub Actions  
**Production Branch:** `main`