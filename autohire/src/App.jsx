
import './App.css'
import Home from './components/Home.jsx'
import { BrowserRouter as Router,Routes,Route, useLocation,  } from 'react-router-dom'
import Navbar from './components/shared/Navbar.jsx'


import About from './components/About.jsx'
import Features from './components/features.jsx'

import Footer from './components/shared/Footer.jsx'
import Dashboard from './components/dasboard/pages/Dashboard.jsx'
import Login from './components/auth/Login.jsx'
import Register from './components/auth/Register.jsx'
import { getAuthStatus } from './store/actions/index.js'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import RoomList from './components/dasboard/JobPostings/RoomList.jsx'
import CandidateLookUp from './components/dasboard/CandidateLookUp.jsx'



function App() {
  const location = useLocation();
  const dispatch=useDispatch();
  const background = location.state?.background;
      useEffect(() => {
     dispatch(getAuthStatus())
  }, []);
  return (
    <>
     
 
      <Navbar />
      
    <Routes location={background || location}>
      <Route path="/" element={<Home/>}/>  
       <Route path="/dashboard" element={<Dashboard/>}/>  
        <Route path="/features" element={<Features/>}/> 
        <Route path="/rooms" element={<RoomList/>}/>
        <Route path="/searchbar" element={<CandidateLookUp/>}/>
         <Route path="/aboutus" element={<About/>}/>  
          <Route path="/login" element={<Login/>}/>  
          
    </Routes>
         {background && (
        <Routes>
          <Route path="/login" element={<Login isModal={true} />} />
          <Route path="/register" element={<Register isModal={true} />} />
        </Routes>
      )}
          <Footer/>
   
    </>
  )
}

export default App

