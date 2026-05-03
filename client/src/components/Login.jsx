import { useState } from "react";
import { useAuthContext } from "../contexts/AuthContext";

function Login({ setAuthModal }) {
  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });
  const { login } = useAuthContext();

  const handleOnChange = (e) => {
    setUserData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(userData);
    setAuthModal(null);
  };

  return (
    <div className="auth-card">
      <form onSubmit={handleSubmit}>
        <table>
          <tbody>
            <tr>
              <td>Email:</td>
              <td>
                <input
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  onChange={handleOnChange}
                  value={userData.email}
                  required
                />
              </td>
            </tr>

            <tr>
              <td>Password:</td>
              <td>
                <input
                  name="password"
                  type="password"
                  required
                  value={userData.password}
                  placeholder="Enter your password"
                  onChange={handleOnChange}
                />
              </td>
            </tr>
          </tbody>
        </table>

        <button type="submit">Login</button>
      </form>
      <p>
        Do not have an account?{" "}
        <span onClick={() => setAuthModal("signup")}>Signup</span>
      </p>
    </div>
  );
}

export default Login;
