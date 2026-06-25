import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function ClubDetails() {
  return (
    <>
      <Navbar />

      <div className="hero">

        <h1>AI & ML Club</h1>

        <p>
          Learn Artificial Intelligence,
          Machine Learning,
          Deep Learning,
          Data Analytics,
          and real-world projects.
        </p>

        <br />

        <h2>Coordinator</h2>

        <p>Dr. Kumar</p>

        <br />

        <h2>Upcoming Events</h2>

        <p>AI Workshop</p>
        <p>Hackathon 2026</p>
        <p>Project Expo</p>

        <br />

        <h2>Seats Available</h2>

        <p>65 / 100</p>

        <br />

        <Link to="/registerclub">
          <button className="explore-btn">
            Register Now
          </button>
        </Link>

      </div>
    </>
  );
}

export default ClubDetails;