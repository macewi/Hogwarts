import React from "react"
import {useParams,Link} from "react-router"
import { charactersList } from "../assets/charactersData"
import '../App.css'


export default function HogwartsPeopleDetail(){

const params = useParams()


let currentObject = {}
charactersList.map(character=>{character.id===params.id?(currentObject=character.attributes):null})
console.log(currentObject)
return(
<>
<div className="full-character-detail-page">
   

    <div className = "detail-card">
        <img className = "detail-image" src={currentObject.image}/>
        <h4 className="detail-heading">{currentObject.name}</h4>
        <div className="detail-info">
        <p className="detail-each-line">House: {currentObject.house}</p>
        <p className="detail-each-line">Height: {currentObject.height}</p>
        <p className="detail-each-line">Patronus: {currentObject.patronus}</p>
        <p className="detail-each-line">Wands: {currentObject.wands}</p>

        </div>
    </div>
        <Link
    to=".."
    relative="path"
    className="back-to-all"
    >
    Back to All Characters
    </Link>
</div>

</>
    

)

}