import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './Compnents/Navbar.jsx';
import Homepage from './Pages/Homepage.jsx';
import Shopping from './Pages/Shopping.jsx';
import Cart from './Pages/Cart.jsx';

const Layout = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default function AppWrapper() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Homepage />} />
        <Route path="/shopping" element={<Shopping />} />   
        <Route path="/Cart" element={<Cart />} />
      </Route>
    </Routes>
  );
}

