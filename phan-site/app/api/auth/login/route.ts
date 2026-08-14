import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

//This file simply redirects to cognito login.

export async function GET(request: NextRequest) {
  const domain = process.env.COGNITO_DOMAIN;
  const clientId = process.env.COGNITO_CLIENT_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!domain || !clientId || !appUrl) {
    return new NextResponse("Cognito environment variables are missing.", {
      status: 500,
    });
  }

  const loginMode = request.nextUrl.searchParams.get("mode") ?? "login";
  const loginPath = loginMode == "login" ? "/login" : "/signup";
  const loginUrl = new URL(loginPath, domain);
  const state = randomBytes(32).toString("base64");

  loginUrl.searchParams.set("client_id", clientId);
  loginUrl.searchParams.set("response_type", "code");
  loginUrl.searchParams.set("scope", "openid profile email");
  loginUrl.searchParams.set("redirect_uri", `${appUrl}/api/auth/callback`);
  loginUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(loginUrl);

  response.cookies.set("cognito-oauth-state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 10 * 60,
  });

  return response;
}
