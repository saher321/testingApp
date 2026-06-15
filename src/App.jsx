import { useState } from 'react';
import image from './assets/image.jpg';
import { AiFillAlert } from "react-icons/ai";
import './App.css';
import Navbar from './components/navbar/navbar';
import Home from './components/home/home';
import { Route, Routes } from 'react-router-dom';
import About from './components/aboutUs/about';
import Blogs from './components/blogs/blogs';
import Services from './components/services/services';

function App() {
// changes have been made from ali's branch
  return (
    <>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/blogs' element={<Blogs/>}/>
        <Route path='/services' element={<Services/>}/>
        {/* <Route path='/portfolio' element={}/> */}
      </Routes>
    </>
  )
}

export default App
