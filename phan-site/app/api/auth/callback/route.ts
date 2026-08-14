import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const savedState = request.cookies.get("cognito-oauth-state")?.value;

  if (!code || !state || state !== savedState) {
    console.error(
      `Code: ${code !== null}, State: ${state !== null}, Saved State: ${savedState !== null}, State Match: ${state === savedState}`,
    );
    return NextResponse.redirect(new URL("/profile?authError=1", request.url));
  }

  const {
    COGNITO_DOMAIN: domain,
    COGNITO_CLIENT_ID: clientId,
    COGNITO_CLIENT_SECRET: clientSecret,
    NEXT_PUBLIC_APP_URL: appUrl,
  } = process.env;

  if (!domain || !clientId || !clientSecret || !appUrl) {
    console.error("Cognito env vars missing.");
    return removeStateCookie(
      new NextResponse("Cognito environment variables missing.", {
        status: 500,
      }),
    );
  }

  const tokenResponse = await fetch(`${domain}/oauth2/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: clientId,
      code,
      redirect_uri: `${appUrl}/api/auth/callback`,
    }),
    cache: "no-store",
  });

  if (!tokenResponse.ok) {
    console.error("Token request failed.");
    return removeStateCookie(
      NextResponse.redirect(new URL("/profile?authError=2", request.url)),
    );
  }

  const tokens = (await tokenResponse.json()) as { id_token?: string };

  if (!tokens.id_token) {
    console.error("No token provided.");
    return removeStateCookie(
      NextResponse.redirect(new URL("/profile?authError=3", request.url)),
    );
  }

  const response = NextResponse.redirect(new URL("/profile", request.url));
  response.cookies.set("cognito-id-token", tokens.id_token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return removeStateCookie(response);
}

function removeStateCookie(resp: NextResponse) {
  resp.cookies.delete("cognito-oauth-state");
  return resp;
}
