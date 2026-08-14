import { NextResponse } from "next/server";

export async function GET() {
  const domain = process.env.COGNITO_DOMAIN;
  const clientId = process.env.COGNITO_CLIENT_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!domain || !clientId || !appUrl) {
    return new NextResponse("Cognito environment variables are missing.", {
      status: 500,
    });
  }

  const logoutUrl = new URL("/logout", domain);

  logoutUrl.searchParams.set("client_id", clientId);
  logoutUrl.searchParams.set("logout_uri", `${appUrl}/profile/`);

  const response = NextResponse.redirect(logoutUrl);
  response.cookies.delete("cognito-id-token");
  response.cookies.delete("cognito-oauth-state");

  return response;
}
