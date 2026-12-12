import React from "react"
import {useParams} from "react-router"
import { charactersList } from "../assets/charactersData"
import '../App.css'


export default function HogwartsPeopleDetail(){

const params = useParams()


let currentObject = {}
charactersList.map(character=>{character.id===params.id?(currentObject=character.attributes):null})
console.log(currentObject)
return(


    <div>
        <img src={currentObject.image}/>
        <h4>{currentObject.name}</h4>
        <div className="detail-info">
        <p>House: {currentObject.house}</p>
        <p>Height: {currentObject.height}</p>
        <p>Patronus: {currentObject.patronus}</p>
        <p>Wands: {currentObject.wands}</p>

        </div>
        
        
    </div>

)

}