export enum AuthError {
  BadCallback = 1,
  BadResponse = 2,
  MissingToken = 3,
  BadToken = 4,
  ExpiredToken = 5,
  UserSyncFailed = 6,
}

export function isAuthError(x: unknown): x is AuthError {
  if (typeof x === "number") {
    return Object.values(AuthError).includes(x as AuthError);
  }

  return false;
}
