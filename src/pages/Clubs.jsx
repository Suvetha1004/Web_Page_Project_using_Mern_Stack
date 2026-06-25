import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import "../styles/Clubs.css";

function Clubs() {

const clubs = [
{id:1,name:"AI & ML Club",category:"Technical",seats:65},
{id:2,name:"IETE",category:"Technical",seats:70},
{id:3,name:"Coding Club",category:"Technical",seats:80},
{id:4,name:"Robotics Club",category:"Technical",seats:50},
{id:5,name:"IoT Club",category:"Technical",seats:40},
{id:6,name:"Cyber Security Club",category:"Technical",seats:35},
{id:7,name:"Web Development Club",category:"Technical",seats:90},
{id:8,name:"VLSI Club",category:"Technical",seats:30},
{id:9,name:"Photography Club",category:"Creative",seats:75},
{id:10,name:"Design Club",category:"Creative",seats:55},
{id:11,name:"Music Club",category:"Cultural",seats:60},
{id:12,name:"Dance Club",category:"Cultural",seats:80},
{id:13,name:"Drama Club",category:"Cultural",seats:45},
{id:14,name:"Sports Club",category:"Sports",seats:100},
{id:15,name:"NSS",category:"Social",seats:120},
{id:16,name:"Entrepreneurship Club",category:"Business",seats:40},
{id:17,name:"Literature Club",category:"Creative",seats:50},
{id:18,name:"Eco Club",category:"Social",seats:65}
];

return (
<>
<Navbar />

<div className="clubs-page">

<h1>Available Clubs</h1>

<div className="club-grid">

{clubs.map((club)=>(
<div className="club-card" key={club.id}>

<h2>{club.name}</h2>

<p>{club.category}</p>

<p>Seats: {club.seats}</p>

<Link to={`/club/${club.id}`}>
<button>View Details</button>
</Link>

</div>
))}

</div>

</div>
</>
);
}

export default Clubs;