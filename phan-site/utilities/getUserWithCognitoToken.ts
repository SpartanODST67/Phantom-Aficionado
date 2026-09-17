import { JwtExpiredError } from "aws-jwt-verify/error";
import { COGNITO_ID_TOKEN_KEY, getCognitoVerifier } from "./cognito";
import { getUserByCognitoSub } from "./postgre/db";
import { NextResponse } from "next/server";

export async function getUserByCognitoToken(cognitoToken: string) {
  const { sub } = await getCognitoVerifier().verify(cognitoToken);
  return await getUserByCognitoSub(sub);
}

export function getUserByCognitoTokenErrorHandle(e: unknown) {
  console.error("Cognito error: ", e);

  if (e instanceof JwtExpiredError) {
    const response = NextResponse.json({
      error: "Token expired",
      status: 401,
    });

    response.cookies.delete(COGNITO_ID_TOKEN_KEY);

    return response;
  }

  return NextResponse.json(
    { error: "Failed to retrieve user." },
    { status: 500 },
  );
}
