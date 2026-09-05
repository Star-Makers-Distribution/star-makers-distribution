# Star Makers Distribution

A standalone Vite/React application hosted with AWS Amplify.

## Local development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and fill in the Amazon Cognito values.
3. Start the app with `npm run dev`.

## Authentication

Authentication uses Amazon Cognito through the Amplify JavaScript library. Create a Cognito user pool with email sign-in and self-registration enabled, then set these Amplify environment variables:

```text
VITE_AWS_REGION
VITE_COGNITO_USER_POOL_ID
VITE_COGNITO_USER_POOL_CLIENT_ID
```

To enable Google sign-in, configure Google as an identity provider in the Cognito Hosted UI and also set:

```text
VITE_COGNITO_DOMAIN
VITE_COGNITO_REDIRECT_SIGN_IN
VITE_COGNITO_REDIRECT_SIGN_OUT
```

The redirect URLs must exactly match the Cognito app client's allowed callback and sign-out URLs. For an Amplify deployment, use the deployed domain (and your custom domain, if applicable).

## Deploy

Connect this repository to AWS Amplify Hosting. Set the variables above in the Amplify console under **Hosting → Environment variables**, then use the standard build settings:

```text
Build command: npm run build
Output directory: dist
```

For a React single-page app, configure the Amplify rewrite rule `/* → /index.html` with status `200` so direct visits to routes such as `/login` work.
