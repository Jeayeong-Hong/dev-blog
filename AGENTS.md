<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md

## Project

This project is a personal developer blog built with Next.js.

The goal is maintainability, readability, and modern Next.js architecture.

---

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Biome
- MDX

---

## General Rules

- Prefer Server Components.
- Use Client Components only when necessary.
- Keep components small and focused.
- Favor composition over large components.
- Avoid unnecessary abstraction.
- Follow TypeScript strict mode.
- Use async/await instead of Promise chains.
- Do not use any unless unavoidable.

---

## Folder Structure

- app: routing only
- domains: domain-specific logic
- components: reusable UI
- lib: shared utilities
- config: configuration
- content/posts: MDX articles

---

## Coding Style

- Use named exports.
- Use arrow functions.
- Keep functions short.
- Prefer early return.
- Remove unused code.
- Organize imports.

---

## Styling

- Tailwind CSS only.
- Avoid inline styles.
- Prefer reusable UI components.

---

## Blog

- Blog posts are written in MDX.
- Images are stored in /public/images/posts.
- Keep metadata consistent.

---

## Dependencies

Before introducing a new dependency:

- explain why it is needed
- prefer built-in Next.js features
- avoid duplicate functionality

---

## AI Guidelines

When generating code:

- follow existing project structure
- avoid over-engineering
- explain architectural decisions briefly
- do not change unrelated files
- preserve existing naming conventions