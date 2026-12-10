import { useState,useEffect } from 'react'

import './App.css'

function App() {
const [harryPotterData,setHarryPotterData]=useState([])
const [loading,setLoading] = useState(true)

useEffect(
()=>
  {fetch("https://hp-api.onrender.com/api/characters")
.then(res=>res.json())
.then(data=>{setHarryPotterData(data)
  setLoading(false)
}

)},[]

)



  return (
    <>
    {!loading ? 
    <h1>{harryPotterData[0].name}</h1>:
    "still loading"}
      {console.log(harryPotterData[1])}
      <img src={harryPotterData.length>0 && harryPotterData[1].image} alt ="harry's image"/>
    </>
  )
}

export default App
