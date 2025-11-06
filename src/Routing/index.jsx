import React from 'react'
import { Route, Routes } from 'react-router-dom'
import FrontEnd from '../pages/FrontEnd'
import Dashboard from '../pages/Dashboard'

const Routing = () => {
  return (
    <Routes>
      <Route path='/*' element = {<FrontEnd/>} />
      <Route path='dashboard' element = {<Dashboard/>} />
    </Routes>
  )
}

export default Routing
