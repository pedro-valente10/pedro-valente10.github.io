# Content Management Guide

## 1. Overview

This document establishes the standards and procedures for creating, organizing, editing, and maintaining content within the Personal Portfolio website.

The project uses a file-based content architecture.

Personal information, professional experience, projects, and written publications are stored locally and processed during the Astro build process.

No database or external CMS is required.

The primary objectives are:

- Maintain consistent content structure.
- Separate content from presentation.
- Simplify content updates.
- Ensure data validation.
- Avoid duplicated information.
- Facilitate future content expansion.

---

## 2. Content Organization

The project uses two primary content storage mechanisms.

### 2.1 Structured Data

The `src/data/` directory contains structured information with relatively predictable fields.

Examples:

| File | Content |
|---|---|
| `site.ts` | Global website configuration. |
| `profile.ts` | Personal information and introduction. |
| `navigation.ts` | Navigation items and routes. |
| `experience.ts` | Professional and organizational experience. |
| `education.ts` | Academic background. |
| `skills.ts` | Technical competencies. |
| `certifications.ts` | Certifications and qualifications. |
| `social-links.ts` | Social media and contact links. |

These files should export typed data structures.

Example:

```typescript
export const profile = {
  name: "Your Name",
  role: "Computer Science Student",
  location: "Rio de Janeiro, Brazil",
  email: "your-email@example.com",
};
```

The example values must be replaced with the actual information.

### 2.2 Markdown Content Collections

The `src/content/` directory stores longer editorial content.

The initial collections are:

```text
src/content/
│
├── projects/
│   ├── project-one.md
│   ├── project-two.md
│   └── project-three.md
│
└── writing/
    ├── article-one.md
    └── article-two.md
```

Each Markdown file represents an independent content entry.

Astro Content Collections validate these entries using the schemas defined in `src/content.config.ts`.

---

## 3. Project Content

Projects are stored in:

`src/content/projects/`

Each project should have its own Markdown file.

### 3.1 File Naming Convention

Use lowercase, descriptive filenames with hyphens separating words.

Examples:

```text
ryth-website.md
alianca-consulting-ai.md
personal-portfolio.md
```

Avoid spaces, uppercase letters, special characters, and ambiguous names.

### 3.2 Project Schema

The current project schema defines the following fields:

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | String | Yes | Project name. |
| `description` | String | Yes | Short project summary. |
| `publishDate` | Date | Yes | Project publication or presentation date. |
| `category` | String | Yes | Main project category. |
| `featured` | Boolean | No | Whether the project should receive homepage prominence. |
| `status` | Enum | Yes | Project development status. |
| `technologies` | String Array | Yes | Technologies used. |
| `githubUrl` | URL | No | Repository address. |
| `demoUrl` | URL | No | Live demonstration address. |

Allowed project statuses:

- `completed`
- `in-progress`

Use `completed` only when the project has reached its intended completion state.

Use `in-progress` when development is ongoing.

### 3.3 Project Template

Use the following template when creating a new project.

```markdown
---
title: "Project Name"

description: "A concise description of the project."

publishDate: 2026-12-19

category: "Software Development"

featured: false

status: "completed"

technologies:
  - TypeScript
  - Astro
  - CSS

githubUrl: "https://github.com/username/repository"

demoUrl: "https://example.com"
---

## Overview

Introduce the project and explain its main purpose.

## Problem

Describe the problem or opportunity that motivated
the development.

## Solution

Explain the proposed solution and its main features.

## Architecture

Describe the architecture, technologies, and
important technical decisions.

## Implementation

Explain the implementation process and relevant
engineering challenges.

## Results

Present the final outcome, achievements, and
lessons learned.
```

Optional URL fields may be omitted entirely when unavailable.

### 3.4 Project Writing Guidelines

Project descriptions should communicate technical competence and problem-solving ability.

Prefer explaining:

- The context and motivation.
- The problem being addressed.
- The architecture and technologies.
- Your individual contribution.
- Important engineering decisions.
- Challenges encountered.
- The final outcome.

Avoid:

- Generic descriptions.
- Unsupported performance claims.
- Excessive technology lists without context.
- Presenting unfinished functionality as completed.
- Claiming ownership of work performed by other contributors.

When describing collaborative projects, clearly distinguish individual contributions from team achievements.

---

## 4. Writing and Articles

Written publications are stored in:

`src/content/writing/`

Each article must have its own Markdown file.

### 4.1 File Naming Convention

Examples:

```text
software-architecture.md
artificial-intelligence.md
philosophical-reflections.md
creative-writing.md
```

### 4.2 Writing Schema

The current collection defines:

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | String | Yes | Article title. |
| `description` | String | Yes | Short article summary. |
| `publishDate` | Date | Yes | Publication date. |
| `category` | String | Yes | Editorial category. |

### 4.3 Article Template

```markdown
---
title: "Article Title"

description: "A brief summary of the publication."

publishDate: 2026-12-19

category: "Technology"
---

# Article Title

Introduction.

## First Section

Article content.

## Second Section

Article content.

## Conclusion

Final considerations.
```

### 4.4 Editorial Guidelines

Articles should prioritize:

- Clear organization.
- Consistent terminology.
- Readable paragraphs.
- Meaningful headings.
- Proper references when applicable.
- Originality and accuracy.

Avoid excessively long paragraphs and unnecessary repetition.

For technical articles, explain specialized concepts when they are introduced.

---

## 5. Personal and Professional Information

Structured personal information should be maintained in `src/data/`.

### 5.1 Profile

The profile file should contain information used throughout the website.

Recommended fields:

- Full name.
- Professional title.
- Short introduction.
- Location.
- Professional availability.
- Main areas of interest.

Avoid duplicating profile information inside unrelated components.

### 5.2 Experience

Professional and organizational experiences should be maintained in `experience.ts`.

Recommended information:

- Organization.
- Position.
- Start date.
- End date, when applicable.
- Description.
- Main responsibilities.
- Relevant achievements.

Descriptions should emphasize concrete contributions rather than generic job responsibilities.

### 5.3 Education

Academic records should be maintained in `education.ts`.

Recommended information:

- Institution.
- Degree or program.
- Start date.
- Expected or actual completion date.
- Current status.
- Relevant academic information.

### 5.4 Skills

Technical skills should be grouped by category.

Recommended categories include:

- Programming Languages.
- Web Development.
- Software Engineering.
- Infrastructure and Tools.
- Artificial Intelligence.
- Data Science.
- Cybersecurity.

Only include technologies and competencies that can be reasonably demonstrated or discussed.

Avoid assigning arbitrary proficiency percentages unless a meaningful and defensible measurement exists.

### 5.5 Certifications

Certification entries should include:

- Certification name.
- Issuing institution.
- Issue date.
- Credential URL, when available.

---

## 6. Content Validation

Content validation is handled through Astro Content Collections and Zod schemas.

The schema configuration is maintained in:

`src/content.config.ts`

Every new content entry must satisfy its collection schema.

For example, project entries must include:

- A valid title.
- A description.
- A valid publication date.
- A category.
- An accepted status.
- A technology array.

Invalid content should be corrected before deployment.

Do not bypass schema validation simply to accommodate incorrectly structured content.

If a new content field becomes necessary, update the corresponding schema and all affected components.

---

## 7. Assets and Media

Static assets should be organized according to their purpose.

### 7.1 Public Assets

The `public/` directory stores files that must be directly accessible through public URLs.

Examples:

- Resume PDF.
- Favicon.
- Social sharing images.
- Web manifest.
- Public icons.
- Custom font files.

Example:

```text
public/
├── cv/
│   └── curriculum.pdf
│
├── images/
│   └── og-cover.png
│
└── favicon.svg
```

A file located at `public/cv/curriculum.pdf` is accessible through `/cv/curriculum.pdf`.

### 7.2 Processed Assets

The `src/assets/` directory stores images and resources that should be processed by Astro.

Examples:

- Project screenshots.
- Illustrations.
- Background images.
- Editorial images.

Prefer Astro's image optimization capabilities when displaying local images.

### 7.3 Image Guidelines

- Use descriptive filenames.
- Prefer modern image formats such as WebP or AVIF when appropriate.
- Provide meaningful alternative text.
- Avoid unnecessarily large image files.
- Maintain consistent aspect ratios for repeated visual components.
- Avoid decorative images that negatively affect readability.

---

## 8. Content Update Workflow

When adding or updating content, follow this workflow.

### Adding a New Project

1. Create a Markdown file in `src/content/projects/`.
2. Follow the established filename convention.
3. Add all required frontmatter fields.
4. Write the project description using the standard structure.
5. Add relevant screenshots and assets.
6. Verify all external links.
7. Run content and TypeScript validation.
8. Confirm that the project appears correctly in the portfolio.

### Updating Personal Information

1. Identify the corresponding file in `src/data/`.
2. Modify the relevant fields.
3. Avoid duplicating the same information elsewhere.
4. Check all components that consume the updated data.
5. Validate the application.

### Publishing an Article

1. Create a Markdown file in `src/content/writing/`.
2. Add the required metadata.
3. Write and review the content.
4. Verify references and links.
5. Run validation.
6. Confirm that the article is correctly displayed.

---

## 9. Content Quality Standards

Before publishing, verify the following:

- [ ] All required metadata is present.
- [ ] Content follows the established structure.
- [ ] Dates are correct.
- [ ] Links are valid.
- [ ] Images have appropriate alternative text.
- [ ] No confidential information is included.
- [ ] Technical claims are accurate.
- [ ] Collaborative contributions are correctly attributed.
- [ ] Grammar and spelling have been reviewed.
- [ ] The resulting page is responsive.

---

## 10. Important Considerations

The website is publicly accessible.

All content committed to the repository should be considered public unless the repository and its generated deployment are explicitly restricted.

Never include:

- Passwords.
- Private API keys.
- Authentication tokens.
- Personal access credentials.
- Confidential client information.
- Private documents or internal project data.

The repository should contain only information intended for public presentation.

---

## 11. Related Documentation

- `ARCHITECTURE.md` — Technical architecture and project organization.
- `DEPLOYMENT.md` — Development environment and deployment procedures.

---

**Document Status:** Initial Content Specification  
**Project:** Personal Portfolio  
**Content Strategy:** File-Based, Schema-Validated