import React from "react"
import { useState,useEffect } from 'react'

export default function HogwartsPeople(){

    const [harryPotterData,setHarryPotterData]=useState([])
const [loading,setLoading] = useState(true)

useEffect(
()=>
  {fetch("https://api.potterdb.com/v1/characters?page[size]=100&page[number]=1")
.then(res=>res.json())
.then(data=>
  {setHarryPotterData(data.data)
  setLoading(false)
  console.log(data.data)
}

)},[]

)

return(

    <>
    {!loading ? 
    <h1>{harryPotterData[60].attributes.name}</h1>:
    "still loading"}
      
      {harryPotterData.length>0 &&
      <img src={harryPotterData[60].attributes.image} alt ="person image"/>}
    </>

)
}