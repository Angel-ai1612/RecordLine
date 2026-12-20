# Routes

TanStack Start uses **file-based routing**. Every `.tsx` file in this directory
defines a route. Do **not** create `src/pages/`, `src/routes/_app/index.tsx`, or
`app/layout.tsx`, those are Next.js / Remix conventions. The only root layout
is `src/routes/__root.tsx`.

## Current workbench routes

The workspace list lives at `/workspaces`. Workspace pages use flat filenames such as `w.$workspaceId.documents.tsx`, which map to `/w/$workspaceId/documents`. The same prefix is used by the graph, conflicts, timeline, ask and audit pages.

Read the workspace ID from the route parameters and pass it explicitly to the hooks in `src/api/hooks.ts`. Do not supply a fallback workspace or import `src/api/client.ts` directly into a page. The root shell in `__root.tsx` owns the shared sidebar; workspace leaf pages should not add another shell.

The table below illustrates routing conventions; it is not a list of implemented pages.

## Conventions

| File                     | URL                                                    |
| ------------------------ | ------------------------------------------------------ |
| `index.tsx`              | `/`                                                    |
| `about.tsx`              | `/about`                                               |
| `users/index.tsx`        | `/users`                                               |
| `users/$id.tsx`          | `/users/:id` (dynamic, bare `$`, no curly braces)      |
| `posts/{-$category}.tsx` | `/posts/:category?` (optional segment)                 |
| `files/$.tsx`            | `/files/*` (splat, read via `_splat` param, never `*`) |
| `_layout.tsx`            | layout route (renders children via `<Outlet />`)       |
| `__root.tsx`             | app shell, wraps every page; preserve `<Outlet />`     |

`routeTree.gen.ts` is auto-generated. Don't edit it by hand.
