import React from "react"
import { useState,useEffect } from 'react'
import {Link} from "react-router"

import { charactersList } from "../assets/charactersData"

export default function HogwartsPeople(){


const characters = charactersList.map(eachCharacter=>
    <div key = {eachCharacter.id} className= "each-group">
      <Link to={`/characters/${eachCharacter.id}`}>
      <img className = "each-image"src={eachCharacter.attributes.image} alt ="person image"/>
      <h3 className="each-name">{eachCharacter.attributes.name}</h3>
      <h4 className = "each-house">{eachCharacter.attributes.house}</h4>
      </Link>
  </div>
      
)
return(

    <> 
    <div className="page">
      {characters}
    </div>  
    </>

)
}