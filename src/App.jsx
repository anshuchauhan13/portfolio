
import './App.css'
import Home from './pages/Home'
import About from './pages/About'

import { Routes, Route, BrowserRouter } from "react-router-dom"
import Experience from './pages/Experience'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home></Home>}> </Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path="/experience" element={<Experience></Experience>}></Route>
      </Routes>
    </BrowserRouter>

  )
}

export default App
