import { Navigate, Route, Routes } from "react-router";
import Register from "./pages/Register";
import Login from "./pages/Login";
// import Profile from "./pages/Profile";
import { authUser } from "./lib/userStore";
import { useEffect } from "react";
import IsLoading from "./components/IsLoading";
import { Toaster } from "react-hot-toast";
import Chats from "./pages/Chats";

function App() {
  const { checkAuth, isChecking, auth } = authUser();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  console.log({ auth });

  if (isChecking) return <IsLoading />;

  return (
    <div className="min-h-screen relative bg-slate-600 flex justify-center items-center p-4 overflow-hidden ">
      <Toaster />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient
      (to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size[14px_24px]"
      />
      <div className="absolute top-0 -left-4 size-96 bg-pink-500 opacity-20 blur-[100px]" />
      <div className="absolute bottom-0 -right-4 size-96 bg-cyan-500 opacity-20 blur-[100px]" />
      <Routes>
        <Route
          path="/"
          element={auth ? <Chats /> : <Navigate to={"/login"} />}
        />
        <Route
          path="/login"
          element={!auth ? <Login /> : <Navigate to={"/"} />}
        />
        <Route
          path="/register"
          element={!auth ? <Register /> : <Navigate to={"/"} />}
        />
        {/* <Route
          path="/profile"
          element={!auth ? <Profile /> : <Navigate to={"/login"} />}
        /> */}
      </Routes>
    </div>
  );
}

export default App;
