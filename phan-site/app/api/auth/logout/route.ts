import { getCognitoEnvironmentVariables } from "@/utilities/cognito";
import { NextResponse } from "next/server";

export async function GET() {
  const envVariables = getCognitoEnvironmentVariables();
  if (!envVariables) {
    return new NextResponse("Cognito environment variables are missing.", {
      status: 500,
    });
  }
  const { domain, clientId, appUrl } = envVariables;

  const logoutUrl = new URL("/logout", domain);

  logoutUrl.searchParams.set("client_id", clientId);
  logoutUrl.searchParams.set("logout_uri", `${appUrl}/profile/`);

  const response = NextResponse.redirect(logoutUrl);
  response.cookies.delete("cognito-id-token");
  response.cookies.delete("cognito-oauth-state");

  return response;
}
