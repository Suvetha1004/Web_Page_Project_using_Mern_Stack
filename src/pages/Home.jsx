import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {

 const navigate = useNavigate();

 return (
  <>
   <Navbar />

   <div className="hero">

    <h1>ClubVerse</h1>

    <h3>Smart Campus Club Portal</h3>

    <div className="stats">

     <div className="card">
      <h2>18</h2>
      <p>Clubs</p>
     </div>

     <div className="card">
      <h2>50+</h2>
      <p>Events</p>
     </div>

     <div className="card">
      <h2>100+</h2>
      <p>Certificates</p>
     </div>

     <div className="card">
      <h2>Leadership</h2>
      <p>Programs</p>
     </div>

    </div>

    <button
     className="explore-btn"
     onClick={() => navigate("/clubs")}
    >
      Explore Clubs
    </button>

   </div>
  </>
 );
}

export default Home;