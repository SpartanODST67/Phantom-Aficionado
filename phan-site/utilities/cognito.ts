import { CognitoJwtVerifier } from "aws-jwt-verify";

export const COGNITO_ID_TOKEN_KEY = "cognito-id-token" as const;
export const CONGITO_OAUTH_STATE_KEY = "cognito-oauth-state" as const;

const { COGNITO_USER_POOL_ID: userPoolId, COGNITO_CLIENT_ID: clientId } =
  process.env;

if (!userPoolId || !clientId)
  throw new Error("Cognito environment variables missing.");

export const cognitoVerifier = CognitoJwtVerifier.create({
  userPoolId,
  tokenUse: "id",
  clientId,
});

export function getCognitoEnvironmentVariables() {
  const {
    COGNITO_DOMAIN: domain,
    COGNITO_CLIENT_ID: clientId,
    COGNITO_CLIENT_SECRET: clientSecret,
    NEXT_PUBLIC_APP_URL: appUrl,
    COGNITO_REGION: region,
    COGNITO_USER_POOL_ID: poolId,
  } = process.env;

  if (!domain || !clientId || !clientSecret || !appUrl || !region || !poolId) {
    console.error("Cognito env vars missing.");
    return null;
  }

  return {
    domain,
    clientId,
    clientSecret,
    appUrl,
    region,
    poolId,
  };
}
