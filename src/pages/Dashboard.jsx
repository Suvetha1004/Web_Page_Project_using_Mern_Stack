import Navbar from "../components/Navbar";

function Dashboard() {
  const clubs =
    JSON.parse(localStorage.getItem("registeredClubs")) || [];

  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>My Dashboard</h1>

        {clubs.length > 0 ? (
          clubs.map((item, index) => (
            <div
              className="card"
              key={index}
              style={{ margin: "20px auto" }}
            >
              <h2>{item.club}</h2>
              <p>Member : {item.name}</p>
            </div>
          ))
        ) : (
          <h2>No Club Registered Yet</h2>
        )}
      </div>
    </>
  );
}

export default Dashboard;