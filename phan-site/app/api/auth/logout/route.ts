import {
  COGNITO_ID_TOKEN_KEY,
  CONGITO_OAUTH_STATE_KEY,
  getCognitoEnvironmentVariables,
} from "@/utilities/cognito";
import { NextResponse } from "next/server";

export async function GET() {
  const envVariables = getCognitoEnvironmentVariables();
  if (!envVariables) {
    return NextResponse.json(
      { error: "Cognito environment variables are missing." },
      {
        status: 500,
      },
    );
  }
  const { domain, clientId, appUrl } = envVariables;

  const logoutUrl = new URL("/logout", domain);

  logoutUrl.searchParams.set("client_id", clientId);
  logoutUrl.searchParams.set("logout_uri", `${appUrl}/profile/`);

  const response = NextResponse.redirect(logoutUrl);
  response.cookies.delete(COGNITO_ID_TOKEN_KEY);
  response.cookies.delete(CONGITO_OAUTH_STATE_KEY);

  return response;
}
