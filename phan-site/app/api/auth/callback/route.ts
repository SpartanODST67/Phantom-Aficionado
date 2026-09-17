import {
  COGNITO_ID_TOKEN_KEY,
  CONGITO_OAUTH_STATE_KEY,
  getCognitoEnvironmentVariables,
  getCognitoVerifier,
} from "@/utilities/cognito";
import { AuthError } from "@/utilities/errors";
import {
  createUserWithCognito,
  getUserByCognitoSub,
} from "@/utilities/postgre/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const envVariables = getCognitoEnvironmentVariables();
  if (!envVariables) {
    return removeStateCookie(
      NextResponse.json(
        { error: "Cognito environment variables missing." },
        {
          status: 500,
        },
      ),
    );
  }

  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const savedState = request.cookies.get(CONGITO_OAUTH_STATE_KEY)?.value;

  if (!code || !state || state !== savedState) {
    console.error(
      `Code: ${code !== null}, State: ${state !== null}, Saved State: ${savedState !== null}, State Match: ${state === savedState}`,
    );
    return NextResponse.redirect(
      new URL(`/profile?authError=${AuthError.BadCallback}`, request.url),
    );
  }

  const { domain, clientId, clientSecret, appUrl } = envVariables;

  try {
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
        NextResponse.redirect(
          new URL(`/profile?authError=${AuthError.BadResponse}`, request.url),
        ),
      );
    }

    const tokens = (await tokenResponse.json()) as { id_token?: string };

    if (!tokens?.id_token) {
      console.error("No token provided.");
      return removeStateCookie(
        NextResponse.redirect(
          new URL(`/profile?authError=${AuthError.MissingToken}`, request.url),
        ),
      );
    }

    const { id_token: idToken } = tokens;
    let cognitoData;
    try {
      cognitoData = await getCognitoVerifier().verify(idToken);
    } catch (e) {
      console.error("Cognito error: ", e);
      return NextResponse.redirect(
        new URL(`/profile?authError=${AuthError.BadToken}`, request.url),
      );
    }

    try {
      const { "cognito:username": username, sub } = cognitoData;
      if ((await getUserByCognitoSub(sub)) == null) {
        await createUserWithCognito(username, sub);
      }
    } catch (e) {
      console.error("Failed to sync users with cognito: ", e);
      return NextResponse.redirect(
        new URL(`/profile?authError=${AuthError.UserSyncFailed}`, request.url),
      );
    }

    const response = NextResponse.redirect(new URL("/profile", request.url));
    response.cookies.set(COGNITO_ID_TOKEN_KEY, tokens.id_token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
    return removeStateCookie(response);
  } catch (e) {
    console.error("Callback route failed: ", e);
    return removeStateCookie(
      NextResponse.json({ error: "Failed callback route." }, { status: 502 }),
    );
  }
}

function removeStateCookie(resp: NextResponse) {
  resp.cookies.delete(CONGITO_OAUTH_STATE_KEY);
  return resp;
}
