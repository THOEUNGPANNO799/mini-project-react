import React from 'react';
import Navbar from './Components/Navbar/Navbar';
import { Routes, Route } from 'react-router-dom';
import Homepage from './Pages/Homepage/Homepage';
import Cart from './Components/Cart/Cart';
import ProductList from './Components/ProductList/ProductList';
import Footer from './Components/Footer/Footer'
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/product/:id' element={<ProductList/>}/>
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;
