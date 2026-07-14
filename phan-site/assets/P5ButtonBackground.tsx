import Persona5Button from "./Persona5Button.svg";
import Persona5ButtonBordered from "./Persona5ButtonBackground.svg";

interface P5ButtonProps extends React.ComponentPropsWithoutRef<"svg"> {
  bordered?: boolean;
}

export default function P5ButtonBackground({
  bordered = true,
  ...props
}: P5ButtonProps) {
  if (bordered) return <Persona5ButtonBordered {...props} />;
  else return <Persona5Button {...props} />;
}
