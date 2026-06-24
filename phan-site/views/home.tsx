export default function HomeView() {
  return (
    <div className="flex flex-col flex-1 w-full h-full pt-8">
      <Header />
      <Greeting />
      <Nav />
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
    <>
      <p>Welcome to the Phantom Thief Channel!</p>
      <p>
        This is a fan site for those who support the Phantom Thieves of Hearts
        and wish for action!
      </p>
      <p>
        I probably don't have to say this, but the Phantom Thieves don't
        actually exist, so don't use this forum in the same way the characters
        do in the game.
      </p>
    </>
  );
}

function Nav() {
  return (
    <>
      <button>Profile</button>
      <button>Forum</button>
      <button>Survey</button>
    </>
  );
}
