import { P5Border } from "./p5Border";

export function SearchBar() {
  return (
    <P5Border className="w-full p-1">
      <input
        className="bg-p5-black px-2 w-full"
        placeholder="Search for a topic..."
      />
    </P5Border>
  );
}
