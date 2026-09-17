import { Background } from "@/components/p5Background";
import MainContent from "@/components/mainContent";
import { SearchBar } from "@/components/searchBar";
import { HomeButton, ProfileButton } from "@/components/navButton";
import { Suspense } from "react";

export default function ForumLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-1 relative w-screen min-h-0 overflow-hidden">
      <MainContent className="items-center justify-between my-8 gap-4 overflow-x-hidden overflow-y-auto">
        <div className="flex w-full justify-between">
          <HomeButton /> <ProfileButton />
        </div>
        <Suspense fallback={null}>
          <SearchBar />
        </Suspense>
        {children}
      </MainContent>
      <Background />
    </div>
  );
}
