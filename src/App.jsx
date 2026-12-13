
import React from "react"
import HogwartsPeople from "./pages/HogwartsPeople"
import {BrowserRouter,Routes,Route,Link} from "react-router"
import HogwartsPeopleDetail from "./pages/HogwartsPeopleDetail"
import Home from "./pages/Home"
import Layout from "./layout/Layout"

import './App.css'

function App() {

  return (
<>
    <BrowserRouter>
    <Routes>


      <Route path ="/" element = {<Layout />}>
      <Route index element = {<Home />}/>
      <Route path="characters" element = {<HogwartsPeople/>}/>
      <Route path="characters/:id" element = {<HogwartsPeopleDetail/>}/>
      </Route>
      

    </Routes>
    </BrowserRouter></>

  )
}

export default App
