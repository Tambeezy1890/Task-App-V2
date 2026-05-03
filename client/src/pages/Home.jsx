import { useState } from "react";
import Login from "../components/Login";
import Signup from "../components/Signup";
import Status from "../components/Status";
import NavBar from "../components/NavBar";
import { useAuthContext } from "../contexts/AuthContext";
import { useTaskContext } from "../contexts/Task.Context";

function Home() {
  const [authModal, setAuthModal] = useState(null);
  const { user, message, loading } = useAuthContext();

  return (
    <div className="home">
      <NavBar setAuthModal={setAuthModal} />
      {loading ? (
        <h1>Loading...</h1>
      ) : user ? (
        <h1>Welcome back {user.username}</h1>
      ) : (
        <h1>Login to save your data</h1>
      )}
      <div className="status">
        <Status />
      </div>

      {authModal && (
        <div className="modal-backdrop" onClick={() => setAuthModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setAuthModal(null)} className="close-btn">
              X
            </button>

            {authModal === "login" && <Login setAuthModal={setAuthModal} />}
            {authModal === "signup" && <Signup setAuthModal={setAuthModal} />}
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
