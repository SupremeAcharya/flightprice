
import React from 'react'
import {Routes, Route, Navigate} from 'react-router-dom'
import { Home} from "./Home"
import FlightSearchForm from "./Flight"
import AboutUs from "./us"

const Routers = () => {
    return (
      <Routes>  
          <Route path='/' element={<Navigate to='/home'/>} />
          <Route path="/home" element={<Home/>}/>
          <Route path="/predicted-prices" element={<FlightSearchForm/>}/>
          <Route path= "/about-us" element={<AboutUs/>}/>
      </Routes>
    )
  }
  
  export default Routers
  