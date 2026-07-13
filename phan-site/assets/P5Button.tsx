import Persona5Button from "./Persona5Button.svg";
import Persona5ButtonBordered from "./Persona5ButtonBackground.svg";

export default function P5Button({ bordered = true }: { bordered?: boolean }) {
  if (bordered) return <Persona5ButtonBordered />;
  else return <Persona5Button />;
}
