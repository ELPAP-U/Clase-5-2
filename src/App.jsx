import { BrowserRouter, Route,  Routes } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Nosotros from "./pages/Nosotros"
import Servicios from "./pages/Servicios"
import Contactos from "./pages/Contactos"


const App = () => {
  return (
    <BrowserRouter>
    <div className="app">
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/nosotros" element={<Nosotros/>}/>
        <Route path="/servicios" element={<Servicios/>}/>
        <Route path="/contactos" element={<Contactos/>}/>
      </Routes>
      <Footer/>
      </div>
    </BrowserRouter>
  )
}

export default App
