import React from "react"
import Footer from "./Footer"
import HogwartsHeader from "./HogwartsHeader"
import {Outlet} from "react-router"

export default function Layout(){

return(
    <>
        <HogwartsHeader />
        <Outlet />
        <Footer />
    </>
)

}
