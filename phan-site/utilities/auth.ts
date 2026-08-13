import { CognitoJwtVerifier } from "aws-jwt-verify";
import { cookies } from "next/headers";

const { COGNITO_USER_POOL_ID: userPoolId, COGNITO_CLIENT_ID: clientId } =
  process.env;

if (!userPoolId || !clientId)
  throw new Error("Cognito environment variables missing.");

const verifier = CognitoJwtVerifier.create({
  userPoolId,
  tokenUse: "id",
  clientId,
});

export interface Session {
  userId: string;
  email?: string;
  username?: string;
}

export async function auth(): Promise<Session | null> {
  const idToken = (await cookies()).get("cognito-id-token")?.value;
  if (!idToken) return null;

  try {
    const payload = await verifier.verify(idToken);
    const email = typeof payload.email === "string" ? payload.email : undefined;

    return {
      userId: payload.sub,
      email: email,
      username: payload["cognito:username"],
    };
  } catch {
    return null;
  }
}
