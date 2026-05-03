import { useState } from "react";

function Signup({ setAuthModal }) {
  const [userData, setUserData] = useState({
    email: "",
    username: "",
    password: "",
  });
  const handleOnChange = (e) => {
    setUserData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(userData);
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
              <td>Username:</td>
              <td>
                <input
                  name="username"
                  type="text"
                  required
                  value={userData.username}
                  placeholder="Enter your username"
                  onChange={handleOnChange}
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
        <button type="submit">Signup</button>
      </form>
      <p>
        Already have an account?{" "}
        <span onClick={() => setAuthModal("login")}>Login</span>
      </p>
    </div>
  );
}

export default Signup;
