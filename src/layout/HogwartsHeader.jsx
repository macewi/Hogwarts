import React from "react"
import {Link} from "react-router"
import logo from "../assets/images/hogwartsLogo.png"

export default function HogwartsHeader(){

    return (
        <>
        <div className = "header-group">
            <Link to = "/">
            <img className="hogwarts-logo"src={logo} alt="hogwarts logo" />
            </Link>

            <Link to = "/characters">Characters</Link>
        </div>
            

        </>
    )
}
