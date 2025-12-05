import { useEffect, useState } from "react";
import PlaceCard from "./components/PlaceCard";
import "./App.css";


function App() {
  const [places, setPlaces] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  // Fetch places
  const fetchPlaces = async (query = "") => {
    let url = "http://localhost:5000/api/places";
    if (query) {
      url += `?search=${query}`;
    }
    const res = await fetch(url);
    const data = await res.json();
    
    setPlaces(data);
    console.log(places)
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {  
    fetchPlaces();
    }, 2000);
    setLoading(false);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPlaces(search);
  };


  if (loading) {
  return (
    <div style={{
     
      zIndex:2,
      backdropFilter:"blur(4px)",
      backgroundColor:"black",
      textAlign:"center",
      
      alignContent:"center",
      width:"100vw",
      height:"100vh",
      color:"white",
    }}>
      Loading...
    </div>
  );
}

  return (
    <div className="app-container" >
      <h1>Ahmedabad Tours</h1>

      {/* 🔎 Search Bar */}
      <form onSubmit={handleSearch} className="search-bar"    >
        <input
          type="text"
          placeholder="Search places..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="places-grid"  style={{filter:"brightnesss(40%)"}}  >
        {places.length > 0 ? (
          places.map((place) => <PlaceCard key={place.id} places={places} load={setLoading}  place={place}
          
          />)
        ) : (
          <p>No places found.</p>
        )}
      </div>
     
    </div>
  );
}

export default App;
