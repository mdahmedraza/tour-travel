import React from 'react';
import {Routes, Route} from 'react-router-dom';

import Header from './components/header/Header';
import Footer from './components/footer/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Package from './pages/Package';
import Info from './pages/Info';

const App = () => {
  return(
    <>
    <Header />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/package' element={<Package />} />
      <Route path='/info' element={<Info />} />
    </Routes>
    <Footer />
    </>
  )
}

export default App;