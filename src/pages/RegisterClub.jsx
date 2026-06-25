import { useState } from "react";
import Navbar from "../components/Navbar";

function RegisterClub() {
  const [club, setClub] = useState("");
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!club || !name || !rollNo || !email) {
      setMessage("Please fill all fields");
      return;
    }

    const newClub = {
      club: club,
      name: name,
    };

    let clubs =
      JSON.parse(localStorage.getItem("registeredClubs")) || [];

    clubs.push(newClub);

    localStorage.setItem(
      "registeredClubs",
      JSON.stringify(clubs)
    );

    setMessage("Registration Successful!");

    setClub("");
    setName("");
    setRollNo("");
    setEmail("");
  };

  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>Club Registration</h1>

        <select
          value={club}
          onChange={(e) => setClub(e.target.value)}
        >
          <option value="">Select Club</option>
          <option>AI & ML Club</option>
          <option>IETE</option>
          <option>Coding Club</option>
          <option>Robotics Club</option>
          <option>IoT Club</option>
          <option>Cyber Security Club</option>
          <option>Web Development Club</option>
          <option>VLSI Club</option>
          <option>Photography Club</option>
          <option>Design Club</option>
          <option>Music Club</option>
          <option>Dance Club</option>
          <option>Drama Club</option>
          <option>Sports Club</option>
          <option>NSS</option>
          <option>Entrepreneurship Club</option>
          <option>Literature Club</option>
          <option>Eco Club</option>
        </select>

        <br /><br />

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Roll Number"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <button
          className="explore-btn"
          onClick={handleSubmit}
        >
          Submit Registration
        </button>

        <br /><br />

        <h3>{message}</h3>
      </div>
    </>
  );
}

export default RegisterClub;