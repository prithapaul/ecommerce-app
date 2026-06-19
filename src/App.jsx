import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './components/HomePage'
import Contact from './components/Contact'
import Product from './components/Product'
import Testimonia from './components/Testimonia'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/product' element={<Product/>}/>
        <Route path='/Testimonia' element={<Testimonia/>}/>
      </Routes>
    </div>
  )
}

export default App