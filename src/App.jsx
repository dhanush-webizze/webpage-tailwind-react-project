import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import  Footer from'./Components/Footer'
import  Header from'./Components/Header'
import  HomePage from'./Pages/HomePage'
import  About from'./Pages/About'
import  Contact from'./Pages/Contact'


function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/About' element={<About />} />
          <Route path='/Contact' element={<Contact />} />
          <Route path='/Header' element={<Header />} />
          <Route path='/Footer' element={<Footer />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
