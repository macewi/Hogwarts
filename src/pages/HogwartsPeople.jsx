import React from "react"
import { useState,useEffect } from 'react'
import {Link,useSearchParams} from "react-router"

import { charactersList } from "../assets/charactersData"

export default function HogwartsPeople(){

const[filterCharacter,setFilterCharacter] = useSearchParams()
const filterHouse = filterCharacter.get("house")

const displayedCharacters = filterHouse?
charactersList.filter(eachCharacter=>eachCharacter.attributes.house === filterHouse):
charactersList

const characters = displayedCharacters.map(eachCharacter=>
    <div key = {eachCharacter.id} >
      <Link className= "each-group" to={`/characters/${eachCharacter.id}`}>
      <img className = "each-image"src={eachCharacter.attributes.image} alt ="person image"/>
      <h3 className="each-name">{eachCharacter.attributes.name}</h3>
      
      </Link>
  </div>
      
)
return(

    <> 
    <div className = "filter-wrap">
      <Link className = "filter-house" to="?house=Gryffindor">GRYFFINDOR</Link>
      <Link className = "filter-house" to="?house=Slytherin">SLYTHERIN</Link>
      <Link className = "filter-house" to="?house=Hufflepuff">HUFFLEPUFF</Link>
      <Link className = "filter-house" to="?house=Ravenclaw">RAVENCLAW</Link>
      <Link className = "filter-house" to="">CLEAR</Link>
    </div>
    
    <div className="page">
      {characters}
    </div>  
    </>

)
}