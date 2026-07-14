import P5ButtonBackground from "@/assets/P5ButtonBackground";

interface buttonProps extends React.ComponentPropsWithoutRef<"button"> {
  bordered?: boolean;
}

export default function Button({
  bordered = true,
  children,
  ...props
}: buttonProps) {
  return (
    <button
      className="flex relative justify-center items-center p-2"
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
