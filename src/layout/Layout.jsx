import React from "react"
import Footer from "./Footer"
import HogwartsHeader from "./HogwartsHeader"
import {Outlet} from "react-router"

export default function Layout(){

return(
    <>
    <div className = "full-layout">
        <HogwartsHeader />
        <Outlet />
        <Footer />
    </div>
        
    </>
)

}
