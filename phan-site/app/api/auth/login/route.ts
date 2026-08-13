import { NextResponse } from "next/server";

//This file simply redirects to cognito login.

export async function GET() {
  const domain = process.env.COGNITO_DOMAIN;
  const clientId = process.env.COGNITO_CLIENT_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!domain || !clientId || !appUrl) {
    return new NextResponse("Cognito environment variables are missing.", {
      status: 500,
    });
  }

  const loginUrl = new URL("/login", domain);

  loginUrl.searchParams.set("client_id", clientId);
  loginUrl.searchParams.set("response_type", "code");
  loginUrl.searchParams.set("scope", "openid profile email");
  loginUrl.searchParams.set("redirect_uri", `${appUrl}/api/auth/callback`);
  return NextResponse.redirect(loginUrl);
}
