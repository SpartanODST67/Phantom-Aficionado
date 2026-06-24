export default function HomeView() {
  return (
    <>
      <Header />
      <Greeting />
      <Nav />
    </>
  );
}

function Header() {
  return (
    <>
      <h1>Phantom Thief</h1>
      <h2>Request Channel</h2>
    </>
  );
}

function Greeting() {
  return (
    <>
      <p>Welcome to the Phantom Thief Channel!</p>
      <p>Blah blah blah blah blah blah</p>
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
