import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  CONGITO_OAUTH_STATE_KEY,
  getCognitoEnvironmentVariables,
} from "@/utilities/cognito";

export async function GET(request: NextRequest) {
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

  const loginMode = request.nextUrl.searchParams.get("mode") ?? "login";
  if (loginMode != "login" && loginMode != "signup") {
    return NextResponse.json({ error: "Invalid login mode." }, { status: 400 });
  }
  const loginPath = loginMode == "login" ? "/login" : "/signup";
  const loginUrl = new URL(loginPath, domain);
  const state = randomBytes(32).toString("base64");

  loginUrl.searchParams.set("client_id", clientId);
  loginUrl.searchParams.set("response_type", "code");
  loginUrl.searchParams.set("scope", "openid profile email");
  loginUrl.searchParams.set("redirect_uri", `${appUrl}/api/auth/callback`);
  loginUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(loginUrl);

  response.cookies.set(CONGITO_OAUTH_STATE_KEY, state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 10 * 60,
  });

  return response;
}
