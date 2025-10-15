import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppWrapper from './App.jsx';
import { CartProvider } from "./Cartcontext/CartContext";

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider> 
       <AppWrapper />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);
