import { authUser } from "../lib/store";

function Home() {
  const { logOut } = authUser();

  return (
    <div className="z-10">
      <button onClick={logOut}>logout</button>
    </div>
  );
}

export default Home;
