import { cookies } from "next/headers";
import { cognitoVerifier } from "./cognito";

export interface Session {
  userId: string;
  email?: string;
  username?: string;
}

export async function auth(): Promise<Session | null> {
  const idToken = (await cookies()).get("cognito-id-token")?.value;
  if (!idToken) return null;

  try {
    const payload = await cognitoVerifier.verify(idToken);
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
