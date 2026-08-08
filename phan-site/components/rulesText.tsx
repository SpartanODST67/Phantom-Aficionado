import { cn } from "@/utilities/cn";

export function RulesLink({
  className,
}: Readonly<{ className?: string | undefined }>) {
  return (
    <a href="/" className={cn("text-cyan-400 underline", className)}>
      rules
    </a>
  );
}
