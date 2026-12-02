# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vit# HA-Shell 2.0 — integration

Merge the `src`, `public`, and `api` folders into your existing `harshadahire-05` project. Do not replace the entire project. Replace LabShell.jsx and LabShell.css; add labData.mjs and labEngine.mjs in the same components directory. Add public/ha-python-worker.js and api/lab-ask.js in the indicated folders. No npm dependencies required. Keep your existing App.jsx, Navbar.jsx, Footer.jsx, Mobile.css and Vercel /lab rewrite. Keep the Lab link in the footer.

## Local check
`npm run dev` then open http://localhost:5173/lab. Test help, projects, github stats, tree, cd projects, cat naap-bol.md, calc 2*(3+4), theme dracula, quiz, tictactoe, analyze, datafix demo, run stats.py. Python downloads a pinned Pyodide runtime from jsDelivr and may be slow on first use. Only bundled code samples are executable. Voice uses browser speech recognition (can send audio to the browser vendor); allow microphone access and review recognized text before pressing Enter. Voice languages are browser-dependent, not Sarvam AI integration. Basic translated command aliases are included, not arbitrary multilingual command translation.

## Optional Gemini AI
Without configuration, ask shows a friendly error and local commands still work. Create a Gemini API key and choose a model available for your account (e.g. gemini-2.5-flash if available). Create an Upstash Redis database for the shared request cap. Add these server-only environment variables in Vercel project settings:

- GEMINI_API_KEY
- GEMINI_MODEL
- UPSTASH_REDIS_REST_URL
- UPSTASH_REDIS_REST_TOKEN

Do not use VITE_ prefixes, expose these credentials, or commit them. The endpoint permits 30 attempts per UTC day across visitors, fails closed if Redis is unavailable, and bounds input/output. Set provider quotas/spend limits and consider Vercel firewall limits too; a public visitor could exhaust the shared daily quota. Gemini receives the public profile and the current question plus one previous exchange; do not enter sensitive information. AI may be inaccurate. To test the endpoint locally, use `vercel dev` with configured environment variables, not plain Vite. Redeploy after adding variables.

## Deployment
Run `npm run build`, `git status`, `git add .`, `git commit -m "Upgrade HA-Shell developer playground"`, `git push origin main`. Check the production /lab page. Do not commit `.env` files. Existing Vercel configuration must allow /api/lab-ask to reach the function, not a catch-all SPA rewrite. The previous /lab-only rewrite is compatible.

## Scope
GitHub uses live public endpoints with provider rate limits; repos/languages are based on up to the 30 latest updated public repos and activity up to 10 public events. Data science examples use synthetic data and a toy model; they are not real DataFix AI executions. Tic-tac-toe, quiz and simulation commands are included. Arbitrary code execution, Snake and Sarvam voice service integration are intentionally not included. No actual OS commands run.
ejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
