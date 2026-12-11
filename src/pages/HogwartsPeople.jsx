import React from "react"
import { useState,useEffect } from 'react'
import '../App.css'

export default function HogwartsPeople(){

    const [harryPotterData,setHarryPotterData]=useState([])
const [loading,setLoading] = useState(true)

useEffect(() => {
    let isCancelled = false; // Prevents state updates if component unmounts

    async function fetchAllCharacters() {
      let allData = [];
      let nextUrl = 'https://api.potterdb.com/v1/characters?page[size]=100&page[number]=1';

      try {
        while (nextUrl && !isCancelled) {
          const res = await fetch(nextUrl);
          const json = await res.json();

          allData.push(...json.data);
          nextUrl = json.links?.next || null;
        }

        if (!isCancelled) {
          setHarryPotterData(allData);
          setLoading(false);
        }
      } catch (err) {
        if (!isCancelled) {
          console.error('Failed to fetch characters:', err);
          setLoading(false);
        }
      }
    }

    fetchAllCharacters();

    // Cleanup function (critical in React 18+ Strict Mode)
    return () => {
      isCancelled = true;
    };
  }, []);

const characters = harryPotterData.map(eachCharacter=>
  
  <div key = {eachCharacter.id} className= "each-group">
    
      <img className = "each-image"src={eachCharacter.attributes.image} alt ="person image"/>
      <h3 className="each-name">{eachCharacter.attributes.name}</h3>
      <h4 className = "each-house">{eachCharacter.attributes.house}</h4>
  </div>
      
)
console.log(harryPotterData[2])
return(

    <> 
    <div className="page">
      {harryPotterData.length>0 &&
      characters}
      </div>  
       
    </>

)
}