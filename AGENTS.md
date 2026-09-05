# AGENTS.md

## Project Context

This is a standalone React/Vite app deployed through AWS Amplify Hosting. Keep changes focused on the requested feature and preserve existing application conventions.

## Key Files

- `src/`: frontend application source.
- `src/lib/amplify.js`: Amazon Cognito/Amplify client configuration.
- `.env.example`: required public Cognito configuration variables.
- `public/assets/`: static app-owned media served by Amplify.
- `vite.config.js`: standard Vite configuration.

## Working Notes

- Use `npm run dev` for local frontend development.
- Set Cognito values in `.env.local` locally and Amplify Hosting environment variables in production.
- Run `npm install` after pulling dependency changes to generate `package-lock.json`.
- Run the checks from `package.json` before completing code changes when Node.js is available.
