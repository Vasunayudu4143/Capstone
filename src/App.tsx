import React from 'react';

import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Header from './pages/header';
import Homepage from './pages/homepage';
import Login from './pages/Login';
import Register from './pages/Registration';
import ProductPage from './pages/Product';
import AdminProductPage from './pages/AdminProductsPage';
import ProductDetailsPage from './pages/ProductDetails';
import CartPage from './pages/CartPage';

function App() {
  return (
    <div className="App">
       <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/product/:id" element={<ProductDetailsPage/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<CartPage/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/dashboard" element={<Homepage/>} />
        <Route path="/admin/products" element={<AdminProductPage />} />
      </Routes>
    </Router>

    </div>
  );
}

export default App;
