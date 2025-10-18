import { useState } from "react";

const Country = ({ country }) => {

    const [vistied, setVisited]  = useState(false);
    const handleVisited = () =>{
        setVisited(!vistied);
    } 
  return (
    <div style={{ border: "2px solid green", padding: "8px", margin: "4px" }}>
      <h3>Name: {country.country}</h3>
      <div className="country-container">
               <h4>Cities:</h4>
         <ul>
          {country.cities.map((city, i) => (
            <li key={i}>{city}</li>
          ))}
         </ul>
          </div>
         <button onClick={handleVisited}>Visited</button>
         {vistied ? 'I have visited the country' : 'I have visit this country'}
    </div>
  );
};

export default Country;