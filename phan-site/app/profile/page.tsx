import { ErrorAlert } from "@/components/errorAlert";
import MainContent from "@/components/mainContent";
import NavButton, { HomeButton } from "@/components/navButton";
import { BackgroundAlternative } from "@/components/p5Background";
import { P5Border } from "@/components/p5Border";
import { auth, Session } from "@/utilities/auth";
import { AuthError, isAuthError } from "@/utilities/errors";

export default async function Page({
  searchParams,
}: Readonly<{ searchParams: Promise<{ authError?: string }> }>) {
  const session = await auth();
  const { authError } = await searchParams;
  const err = Number.parseInt(authError ?? "");

  return (
    <div className="flex flex-1 relative w-screen min-h-0 overflow-hidden">
      <MainContent className="items-center justify-center my-8 gap-4 overflow-x-hidden overflow-y-auto">
        <div className="flex flex-col gap-2 items-start justify-start">
          <HomeButton />
          <ProfileContent session={session} />
          {isAuthError(err) && <ProfileError authError={err} />}
        </div>
      </MainContent>
      <BackgroundAlternative />
    </div>
  );
}

function ProfileContent({ session }: { session: Session | null }) {
  return (
    <P5Border>
      <div className="flex flex-col bg-p5-black items-center p-2 gap-2">
        <p>Currently signed in as:</p>
        <h3 className="text-3xl percentage-gradient font-header">
          {session
            ? (session.username ?? session.email ?? session.userId)
            : "Anonymous"}
        </h3>
        <div className="flex flex-col justify-center items-center gap-1">
          {session ? (
            <>
              <p className="text-sm text-center opacity-75">
                Your posts will be linked to this username.
              </p>
              <NavButton className="w-fit p-4" href="/api/auth/logout">
                Sign Out
              </NavButton>
            </>
          ) : (
            <>
              <p className="text-sm text-center opacity-75">
                Sign up or create an account to link your posts to your
                username.
              </p>
              <div className="flex flex-row justify-center gap-4">
                <NavButton href="/api/auth/login" className="p-4">
                  Sign In
                </NavButton>
                <NavButton href="/api/auth/login?mode=signup" className="p-4">
                  Sign Up
                </NavButton>
              </div>
            </>
          )}
        </div>
      </div>
    </P5Border>
  );
}

function ProfileError({ authError }: { authError: AuthError }) {
  const msg = (() => {
    switch (authError) {
      default:
      case AuthError.BadCallback:
      case AuthError.BadResponse:
      case AuthError.MissingToken:
      case AuthError.BadToken:
      case AuthError.UserSyncFailed:
        return "An issue occured when signing in.";
      case AuthError.ExpiredToken:
        return "Your session expired. Please sign in again.";
    }
  })();

  return <ErrorAlert errorMsg={msg} />;
}
