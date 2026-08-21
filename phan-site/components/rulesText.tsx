import { cn } from "@/utilities/cn";
import Link from "next/link";

export function RulesLink({
  className,
}: Readonly<{ className?: string | undefined }>) {
  return (
    <Link href="/" className={cn("text-cyan-400 underline", className)}>
      rules
    </Link>
  );
}
