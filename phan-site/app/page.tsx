import MainContent from "@/components/mainContent";
import NavButton from "@/components/navButton";
import { Background } from "@/components/p5Background";

export default function Home() {
  return (
    <div className="flex flex-1 relative w-full h-full overflow-hidden">
      <MainContent className="flex flex-col flex-1 w-full h-full mt-28 gap-8 z-1">
        <Header />
        <div className="flex flex-row gap-8 px-2">
          <Nav />
          <Greeting />
        </div>
      </MainContent>
      <Background />
    </div>
  );
}

function Header() {
  return (
    <div className="flex flex-col items-center w-full text-4xl text-stroke-black xs:text-5xl md:text-6xl">
      <h1>
        <span className="text-p5-maroon font-header">Phantom</span>{" "}
        <span className="text-white text-center font-header">Thief</span>
      </h1>
      <h2 className="text-cyan-400 font-header text-center">Request Channel</h2>
    </div>
  );
}

function Greeting() {
  return (
    <div className="flex flex-col w-[66%] gap-2">
      <p className="text-lg text-center border-b-2 border-b-p5-maroon p-2">
        Welcome to the Phantom Thief Channel!
      </p>
      <p className="text-center">
        This is a fan site for those who support the Phantom Thieves of Hearts
        and wish for action!
      </p>
      <p className="text-xs opacity-25 text-center">
        I probably don't have to say this, but the Phantom Thieves don't
        actually exist, so don't use this forum in the same way the characters
        do in the game.
      </p>
    </div>
  );
}

function Nav() {
  return (
    <div className="flex flex-col w-[33%] gap-4">
      <NavButton className="w-[75%]" href="/">
        Profile
      </NavButton>
      <NavButton className="w-[75%] ml-8" href="/forum">
        Forum
      </NavButton>
      <NavButton className="w-[75%] ml-1" href="/survey">
        Survey
      </NavButton>
    </div>
  );
}
