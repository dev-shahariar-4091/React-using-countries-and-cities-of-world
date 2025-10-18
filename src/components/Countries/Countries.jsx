import { useEffect, useState } from "react";
import Country from "../Country/Country";
import './countries.css'


const Countries = () => {
    const [countries, setCountries]  = useState([]);
    useEffect(() => {
        fetch("https://countriesnow.space/api/v0.1/countries")
        .then(res => res.json())
        .then(data => setCountries(data.data))
    } , [])
         return (
        <div className="country-container">
             <h3>Coutries :{countries.length} </h3>
             {
               countries.map(country => <Country key={country} country={country}></Country>)
             }
        </div>
    );
};

export default Countries;