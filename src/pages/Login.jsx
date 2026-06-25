import { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if (!email || !password) {
      setMessage("Please fill all fields.");
      return;
    }

    setMessage("Login Successful!");

    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <>
      <Navbar />

      <div className="hero">

        <h1>Student Login</h1>

        <p>
          Access your ClubVerse dashboard,
          registrations and events.
        </p>

        <br />

        <input
          type="email"
          placeholder="College Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button
          className="explore-btn"
          onClick={handleLogin}
        >
          Login
        </button>

        <br /><br />

        {message && (
          <h2
            style={{
              color:
                message.includes("Successful")
                  ? "lightgreen"
                  : "yellow"
            }}
          >
            {message}
          </h2>
        )}

      </div>
    </>
  );
}

export default Login;