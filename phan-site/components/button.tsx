import P5ButtonBackground from "@/assets/P5ButtonBackground";
import { gothic } from "@/fonts/fonts";
import { cn } from "@/utilities/cn";

interface buttonProps extends React.ComponentPropsWithoutRef<"button"> {
  bordered?: boolean;
}

export default function Button({
  bordered = true,
  className,
  children,
  disabled,
  ...props
}: buttonProps) {
  return (
    <button
      className={cn(
        `flex relative justify-center items-center p-2 ${gothic.className} hover:brightness-120`,
        className,
        disabled && "opacity-50",
      )}
      disabled={disabled}
      {...props}
    >
      <P5ButtonBackground
        bordered={bordered}
        className="absolute inset-0 w-full h-full"
      />
      <div className="w-full h-full z-2">{children}</div>
    </button>
  );
}
