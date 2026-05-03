import { useAuthContext } from "../contexts/AuthContext";

function NavBar({ setAuthModal }) {
  const { isAuthorised, logout } = useAuthContext();

  return (
    <nav>
      {isAuthorised ? (
        <div className="left-section-header">
          <button onClick={() => logout()} className="logout-btn">
            Logout
          </button>
        </div>
      ) : (
        <div className="auth-btns">
          <button onClick={() => setAuthModal("login")} className="login-btn">
            Login
          </button>
          <button onClick={() => setAuthModal("signup")} className="signup-btn">
            Signup
          </button>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
