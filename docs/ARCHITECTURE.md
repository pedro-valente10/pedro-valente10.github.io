# Software Architecture

## 1. Overview

This document describes the software architecture, technical foundations, project organization, and architectural decisions behind the Personal Portfolio website.

The project is designed as a static-first personal website intended to present personal background, academic and professional information, technical projects, personal interests, and original written content. Its primary navigation is organized as a six-level progression, using a game-inspired concept to guide visitors through the website.

The primary architectural goals are:

- **Maintainability:** Keep the codebase organized, modular, and easy to evolve.
- **Scalability:** Allow new pages, features, and content categories without requiring architectural restructuring.
- **Performance:** Minimize client-side JavaScript and prioritize static page generation.
- **Reusability:** Promote reusable components and shared design patterns.
- **Separation of Concerns:** Keep presentation, application behavior, content, and infrastructure responsibilities independent.
- **Accessibility:** Provide an inclusive and consistent user experience.
- **Developer Experience:** Establish predictable conventions and automated quality checks.

The application does not require a database, authentication system, or dedicated backend infrastructure.

---

## 2. Architectural Style

The project follows a **modular, feature-oriented, static-first architecture**.

Its organization combines two complementary principles:

1. **Separation by technical responsibility:** Shared components, layouts, styles, configuration, and utilities are organized according to their technical purpose.
2. **Feature-based organization:** Components and functionality specific to a particular section are grouped within their respective feature modules.

The architecture is logically divided into the following layers.

### 2.1 Presentation Layer

Responsible for rendering the website and organizing its visual structure.

Main directories:

- `src/pages/`
- `src/layouts/`
- `src/components/`
- `src/styles/`

Responsibilities:

- Define application routes.
- Compose page sections.
- Provide shared layouts.
- Implement reusable visual components.
- Maintain visual consistency and responsive behavior.

### 2.2 Application Layer

Responsible for interactive behavior and client-side functionality.

Main directory:

- `src/features/`

Responsibilities:

- Handle feature-specific interactions.
- Implement project filtering.
- Provide interactive navigation.
- Manage command palette behavior.
- Implement terminal interactions.
- Coordinate client-side components.

Interactive components should be introduced only when their functionality justifies client-side execution.

### 2.3 Domain Layer

Responsible for defining the application's data structures and contracts.

Main directories:

- `src/types/`
- `src/lib/`

Responsibilities:

- Define TypeScript interfaces and types.
- Establish data contracts.
- Implement reusable business-independent utilities.
- Provide shared constants and validation logic.

### 2.4 Data and Content Layer

Responsible for storing and organizing the information displayed throughout the website.

Main directories:

- `src/data/`
- `src/content/`
- `src/content.config.ts`

Responsibilities:

- Store structured personal information.
- Define academic and professional experience.
- Maintain technical skills and certifications.
- Store project descriptions and articles.
- Validate editorial content through schemas.

All content is maintained locally and processed during the build process.

### 2.5 Infrastructure Layer

Responsible for development tooling, build configuration, deployment, and automation.

Main elements:

- `astro.config.mjs`
- `package.json`
- `.github/workflows/`
- `public/`
- Environment configuration.
- Hosting configuration.

### 2.6 Quality Assurance

Responsible for maintaining software quality and preventing regressions.

Main directory:

- `tests/`

Responsibilities:

- Unit testing.
- End-to-end testing.
- Static analysis.
- Type checking.
- Build validation.

---

## 3. Technology Stack

The following technologies constitute the project's technical foundation.

| Technology | Responsibility |
|---|---|
| Astro | Main framework and static site generation. |
| TypeScript | Static typing and development reliability. |
| Tailwind CSS 4 | Utility-first styling. |
| CSS | Global styles, design tokens, and custom visual behavior. |
| React | Complex interactive components when justified. |
| Motion | Advanced animations and transitions. |
| Lucide | Consistent iconography. |
| Vitest | Unit testing. |
| Playwright | End-to-end testing. |
| ESLint | Static code analysis. |
| Prettier | Code formatting. |
| Git | Version control. |
| GitHub Actions | Continuous integration. |
| Vercel | Production hosting and deployment. |

### 3.1 Astro

Astro is the primary application framework.

The project uses Static Site Generation (SSG), generating HTML pages during the build process.

Astro is responsible for:

- Route generation.
- Page composition.
- Layout management.
- Content processing.
- Asset optimization.
- Static HTML generation.

Astro components should be preferred for pages and components that do not require client-side interactivity.

### 3.2 TypeScript

TypeScript is used throughout the application to provide static typing.

Strict type checking should remain enabled.

Avoid using `any` unless there is a documented technical justification.

### 3.3 React

React is reserved for interactive components whose complexity justifies its use.

Examples include:

- Command Palette.
- Interactive Terminal.
- Advanced Project Filters.

Prefer native Astro components and lightweight JavaScript for simpler interactions.

React should not be introduced unnecessarily.

### 3.4 Tailwind CSS

Tailwind CSS 4 provides utility classes for component styling.

Custom CSS remains appropriate for:

- Design tokens.
- Global typography.
- Complex animations.
- Responsive layout rules.
- Reusable visual patterns.

The visual system should remain consistent across the entire application.

---

## 4. Project Structure

The source code follows the directory organization below.

```text
PERSONAL-PORTFOLIO/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .vscode/
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── CONTENT_GUIDE.md
│   └── DEPLOYMENT.md
│
├── public/
│   ├── fonts/
│   ├── icons/
│   └── images/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── navigation/
│   │   └── seo/
│   │
│   ├── features/
│   │   ├── home/
│   │   ├── about/
│   │   ├── portfolio/
│   │   ├── writing/
│   │   ├── lab/
│   │   └── contact/
│   │
│   ├── content/
│   │   ├── projects/
│   │   └── writing/
│   │
│   ├── data/
│   │
│   ├── layouts/
│   │
│   ├── lib/
│   │
│   ├── pages/
│   │
│   ├── styles/
│   │
│   ├── types/
│   │
│   └── content.config.ts
│
├── tests/
│   ├── unit/
│   └── e2e/
│
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── ...
```

### 4.1 Directory Responsibilities

| Directory | Responsibility |
|---|---|
| `components/ui/` | Generic reusable interface components. |
| `components/navigation/` | Shared navigation elements. |
| `components/seo/` | SEO and metadata components. |
| `features/` | Feature-specific components and functionality. |
| `content/` | Markdown-based editorial content. |
| `data/` | Structured personal and professional information. |
| `layouts/` | Shared page layouts. |
| `lib/` | Reusable utilities and shared logic. |
| `pages/` | Route definitions and page composition. |
| `styles/` | Global styling and design system. |
| `types/` | TypeScript contracts and data models. |
| `public/` | Public static assets. |
| `assets/` | Assets processed by the build system. |
| `tests/` | Automated tests. |

### 4.2 Components vs. Features

Generic components belong in `src/components/`.

Feature-specific components belong in `src/features/`.

For example:

- `Button.astro` belongs in `components/ui/`.
- `ProjectCard.astro` belongs in `features/portfolio/components/`.
- `Header.astro` belongs in `components/navigation/`.

This distinction prevents unrelated functionality from accumulating in shared component directories.

---

## 5. Routing and Page Organization

Astro's file-based routing system is used.

The primary navigation contains six pages, in a fixed progression order:

| Level | Navigation label | Route | Purpose |
|---:|---|---|---|
| 1 | Home | `/` | Main introduction and entry point to the website. |
| 2 | About | `/sobre` | Personal background and biography. |
| 3 | Portfolio | `/portfolio` | Collection of projects and their individual detail pages. |
| 4 | Writing | `/escrita` | Articles and original written content. |
| 5 | Lab | `/laboratorio` | Interactive experiments, tools, and technical explorations. |
| 6 | Contact | `/contato` | Contact information and social links; final navigation level. |

The Home navigation item points to the root route (`/`), which is the main screen of the deployed website: <https://pedro-valente10.github.io/>.

### 5.1 Level-Based Navigation Concept

The website's primary pages are treated as levels in a game-inspired progression system. The level number follows the page's position in the navbar, from Home (Level 1) through Contact (Level 6). The navbar order is therefore part of the information architecture and should remain consistent with the table above.

The level concept describes the visitor's navigation progression and presentation model; it does not imply that pages are locked, that users must complete previous pages, or that navigation access is restricted. Visitors should remain free to move directly between any navigation items.

Nested content routes, such as `/portfolio/[slug]` and `/escrita/[slug]`, belong to their parent navigation section and do not introduce additional primary levels.

The main routes are:

| Route | Purpose |
|---|---|
| `/` | Home — main introduction and Level 1. |
| `/sobre` | About — personal background and biography; Level 2. |
| `/portfolio` | Portfolio — project collection; Level 3. |
| `/portfolio/[slug]` | Individual project details within the Portfolio section. |
| `/escrita` | Writing — articles and original writing; Level 4. |
| `/escrita/[slug]` | Individual articles within the Writing section. |
| `/laboratorio` | Lab — interactive experiments and tools; Level 5. |
| `/contato` | Contact — contact information and social links; Level 6. |

Each page should focus on composing its sections rather than implementing their internal functionality.

The shared `MainLayout.astro` is responsible for the common application structure.

Specialized layouts may be created when a particular content type requires a different presentation.

---

## 6. Content Management Strategy

The application uses a file-based content architecture.

No external CMS or database is required.

Two approaches are used.

### 6.1 Structured TypeScript Data

The `src/data/` directory stores structured information such as:

- Personal profile.
- Professional experience, when relevant to the About page or other portfolio content.
- Academic background.
- Technical skills.
- Certifications.
- Navigation links.
- Social profiles.

These files are imported directly by the components that consume their information.

### 6.2 Markdown Content Collections

Astro Content Collections manage editorial content.

The following collections are defined:

- `projects`
- `writing`

Each collection has a schema defined in `src/content.config.ts`.

The schema validates required fields and ensures content consistency.

Content is processed during the build