
import HogwartsPeople from "./pages/HogwartsPeople"
import {BrowserRouter,Routes,Route,Link} from "react-router"

import './App.css'

function App() {

  return (
<>


    <BrowserRouter>
    <Link to="/">home</Link>
<Link to="/characters">characters</Link>
    <Routes>
      <Route path ="/" element = {<h1>home</h1> }/>
      <Route path="/characters" element = {<HogwartsPeople/>}/>
    </Routes>
    
    </BrowserRouter></>

    
  )
}

export default App
