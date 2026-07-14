import Button from "@/components/button";

export default function HomeView() {
  return (
    <div className="flex flex-col flex-1 w-full h-full pt-8 gap-4">
      <Header />
      <div className="flex flex-row gap-2 px-2">
        <Nav />
        <Greeting />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex flex-col items-center w-full text-4xl text-stroke-black sm:text-5xl md:text-6xl">
      <h1>
        <span className="text-p5-maroon">Phantom</span> <span>Thief</span>
      </h1>
      <h2 className="text-cyan-400">Request Channel</h2>
    </div>
  );
}

function Greeting() {
  return (
    <div className="flex flex-col w-[66%] gap-2">
      <p className="text-lg text-center border-b-2 border-b-p5-red p-2">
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
      <Button className="w-[75%]">Profile</Button>
      <Button className="w-[75%] ml-8">Forum</Button>
      <Button className="w-[75%] ml-1">Survey</Button>
    </div>
  );
}
