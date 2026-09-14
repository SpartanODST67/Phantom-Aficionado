import P5ButtonBackground from "@/assets/P5ButtonBackground";
import { gothic } from "@/fonts/fonts";
import { cn } from "@/utilities/cn";
import Link, { LinkProps } from "next/link";
import { ComponentPropsWithRef } from "react";

interface buttonProps
  extends LinkProps, Omit<ComponentPropsWithRef<"a">, keyof LinkProps> {
  bordered?: boolean;
}

export default function NavButton({
  bordered = true,
  className,
  children,
  ...props
}: buttonProps) {
  return (
    <Link
      className={cn(
        `flex relative justify-center items-center p-2 text-center w-fit ${gothic.className} hover:brightness-120`,
        className,
      )}
      {...props}
    >
      <P5ButtonBackground
        bordered={bordered}
        className="absolute inset-0 w-full h-full"
      />
      <div className="w-full h-full z-2">{children}</div>
    </Link>
  );
}

export function HomeButton({ ...props }: Omit<buttonProps, "href">) {
  return (
    <NavButton href="/" {...props}>
      Home
    </NavButton>
  );
}

export function ForumButton({ ...props }: Omit<buttonProps, "href">) {
  return (
    <NavButton href="/forum" {...props}>
      Forum
    </NavButton>
  );
}

export function SurveyButton({ ...props }: Omit<buttonProps, "href">) {
  return (
    <NavButton href="/survey" {...props}>
      Survey
    </NavButton>
  );
}

export function ProfileButton({ ...props }: Omit<buttonProps, "href">) {
  return (
    <NavButton href="/profile" {...props}>
      Profile
    </NavButton>
  );
}
