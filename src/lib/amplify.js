import { Amplify } from 'aws-amplify';

const required = [
  'VITE_AWS_REGION',
  'VITE_COGNITO_USER_POOL_ID',
  'VITE_COGNITO_USER_POOL_CLIENT_ID',
];

export const isAmplifyConfigured = required.every((key) => Boolean(import.meta.env[key]));

if (isAmplifyConfigured) {
  const redirectSignIn = import.meta.env.VITE_COGNITO_REDIRECT_SIGN_IN || window.location.origin;
  const redirectSignOut = import.meta.env.VITE_COGNITO_REDIRECT_SIGN_OUT || window.location.origin;
  const domain = import.meta.env.VITE_COGNITO_DOMAIN;

  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID,
        userPoolClientId: import.meta.env.VITE_COGNITO_USER_POOL_CLIENT_ID,
        loginWith: {
          email: true,
          ...(domain ? {
            oauth: {
              domain,
              scopes: ['openid', 'email', 'profile'],
              redirectSignIn: [redirectSignIn],
              redirectSignOut: [redirectSignOut],
              responseType: 'code',
            },
          } : {}),
        },
      },
    },
  });
}
