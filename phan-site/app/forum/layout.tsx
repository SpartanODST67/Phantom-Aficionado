import { Background } from "@/components/p5Background";
import MainContent from "@/components/mainContent";
import { SearchBar } from "@/components/searchBar";
import NavButton from "@/components/navButton";

export default function ForumLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-1 relative w-screen min-h-0 overflow-hidden">
      <MainContent className="items-center justify-between my-8 gap-4 overflow-x-hidden overflow-y-auto">
        <div className="flex w-full justify-between">
          <NavButton href="/">Home</NavButton>{" "}
          <NavButton href="/">Profile</NavButton>
        </div>
        <SearchBar />
        {children}
      </MainContent>
      <Background />
    </div>
  );
}
