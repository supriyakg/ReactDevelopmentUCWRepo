import FooterComponent from "./components/FooterComponent"
import NavBarComponent from "./components/NavBarComponent"
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router'
import Home from "./pages/Home"
import Services from "./pages/Services"
import About from "./pages/About"
import Contact from "./pages/Contact"
import FooterContent from "./components/FooterContent"
function App() {
  
  return (
    <>
      <BrowserRouter>
          <NavBarComponent />
          <Routes>
              <Route path={'/'} element={<Home />} ></Route>
              <Route path={'/services'} element={<Services />} ></Route>
              <Route path={'/about'} element={<About />} ></Route>
              <Route path={'/contact'} element={<Contact />} ></Route>
          </Routes>
          <FooterContent />
          <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App
