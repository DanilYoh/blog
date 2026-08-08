# Blog Platform

A complete article-publishing frontend with authentication, protected routes and author workflows.

[Live demo](https://blog-amber-gamma.vercel.app/)

## Highlights

- Registration, sign-in, session restoration and profile editing.
- Paginated article feed and individual Markdown article pages.
- Create, edit and delete flows with tag management.
- Favorite/unfavorite interactions and optimistic entity updates.
- Redux Toolkit entity state, reusable API layer and guarded routes.
- Configurable backend URL, Vitest reducer tests and automated GitHub quality checks.

## Stack

React 18, Vite, Redux Toolkit, React Router, React Hook Form, Axios, Ant Design, React Markdown and Sass modules.

## Local setup

Requirements: Node.js 20.19+ and npm 10+.

```bash
npm install
copy .env.example .env.local
npm run dev
```

The public Kata Blog API is used by default. Override `VITE_BLOG_API_URL` to target another compatible backend.

## Quality commands

```bash
npm run lint
npm run test
npm run build
npm run check
```
