import { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    regNo: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = () => {

    if (
      !formData.name ||
      !formData.regNo ||
      !formData.email ||
      !formData.password
    ) {
      setMessage("Please fill all fields.");
      return;
    }

    localStorage.setItem(
      "student",
      JSON.stringify(formData)
    );

    setMessage("Account Created Successfully!");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <>
      <Navbar />

      <div className="hero">

        <h1>Create Account</h1>

        <p>
          Join ClubVerse and explore technical,
          cultural and leadership opportunities.
        </p>

        <br />

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="regNo"
          placeholder="Register Number"
          value={formData.regNo}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="College Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <br /><br />

        <button
          className="explore-btn"
          onClick={handleRegister}
        >
          Register
        </button>

        <br /><br />

        {message && (
          <h2
            style={{
              color:
                message.includes("Successfully")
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

export default Register;