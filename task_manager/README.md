# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

````js
export default defineConfig([
  globalIgnores(['dist']),
  {
    # Task Manager (task_manager)

    `task_manager` is a small React + TypeScript project scaffolded with Vite. It demonstrates an auth-enabled task management UI with reusable components, Auth0 integration, and a focus on accessibility and clean UI.

    --

    **Stack:** React, TypeScript, Vite, Auth0 (optional), CSS, ESLint

    **Status:** Learning / demo application

    --

    **Contents**
    - Project overview
    - Features
    - Architecture & implementation
    - Folder structure
    - Setup & running
    - Scripts
    - Environment & configuration
    - Testing & linting
    - Contributing
    - License

    ## Project overview

    `task_manager` provides a simple task dashboard where authenticated users can create, edit, and delete tasks. The app demonstrates component-driven design, TypeScript typings, and integration patterns for third-party auth providers (Auth0).

    ## Features

    - Task creation, editing, deletion
    - Authentication flow via Auth0 (see `src/components/Auth0Provider.tsx`)
    - Responsive dashboard and accessible components
    - Reusable `Button` component with theming
    - Routing and protected routes (callback/redirect handling)

    ## Architecture & implementation details

    - Components:
      - `Auth0Provider.tsx` — wraps the app with Auth0 context
      - `HomePage.tsx` / `TaskDashboard.tsx` — main pages
      - `LoginButton.tsx` / `LogoutButton.tsx` — auth actions
      - `CallbackPage.tsx` — Auth0 callback handler
      - `ButtonProps.tsx` — typed button component
    - Context:
      - `src/context/` — app-level state and providers
    - Models:
      - `src/models/` — TypeScript types for `Task`, `User`, etc.
    - Pages:
      - `src/pages/` — route-backed views

    Implementation notes:
    - TypeScript typings live in `src/models` and are used across components to keep props and service calls strongly typed.
    - Auth0 integration requires creating an Auth0 application and configuring allowed callback URLs.

    ## Folder structure

    - `index.html` — Vite entry
    - `src/main.tsx` — app bootstrap
    - `src/App.tsx` — routes and layout
    - `src/components/` — UI components
    - `src/context/` — React context providers
    - `src/models/` — TypeScript interfaces and types
    - `src/pages/` — page-level components
    - `public/` — static assets

    ## Setup & running

    Requirements:
    - Node.js (recommended v16+)
    - npm or yarn

    Quickstart:

    ```bash
    git clone <your-repo-url>
    cd Task_manage_assgnmnt/task_manager
    npm install
    # or
    yarn

    npm run dev
    # or
    yarn dev
    ```

    Open http://localhost:5173 in your browser.

    ## Scripts

    - `npm run dev` — start dev server
    - `npm run build` — build production assets
    - `npm run preview` — preview production build
    - `npm run lint` — run ESLint

    See `package.json` for details.

    ## Environment & configuration

    If you use Auth0, create a `.env` file at the project root with the following (example names):

    ```env
    VITE_AUTH0_DOMAIN=your-auth0-domain
    VITE_AUTH0_CLIENT_ID=your-client-id
    VITE_AUTH0_AUDIENCE=your-api-audience
    VITE_AUTH0_REDIRECT_URI=http://localhost:5173/callback
    ```

    Access these values with `import.meta.env.VITE_AUTH0_DOMAIN` in the app.

    ## Testing & linting

    - There are no unit tests by default. Add Vitest or Jest + React Testing Library for component and hook tests.
    - Run `npm run lint` to check code style and fix issues per ESLint config.

    ## Contributing

    1. Fork the repo
    2. Create a branch: `git checkout -b feat/my-change`
    3. Make changes and add tests
    4. Open a PR with a clear description

    Keep changes focused and update this README when adding or changing major features.
````
