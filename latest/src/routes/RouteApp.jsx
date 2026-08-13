import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { ProductProvider } from '../context/ProductContext';

// Layout & Context
import Navbar from '../comoonents/layout/Navbar';
import Footer from '../comoonents/layout/Footer';
import { ProductContext } from '../context/ProductContext';

// Pages
import Homepage from '../page/Homepage';
import Shoppage from '../page/Shoppage';
import ProductDetailPage from '../page/ProductDetailPage';
import CardPage from '../page/CardPage';
import CheckoutPage from '../page/ CheckoutPage';
import NotFoundPage from '../page/NotFoundPage';


function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function RouteApp() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            {/* Core Routes */}
            <Route index element={<Homepage />} />
            <Route path="shop" element={<Shoppage />} />
            <Route path="product/:id" element={<ProductDetailPage />} />
            <Route path="cart" element={<CardPage />} />
            <Route path="checkout" element={<CheckoutPage />} />

            {/* 404 Catch-All */}
            <Route path="*" element={<NotFoundPage />} />
            
          </Route>
        </Routes>
      </BrowserRouter>
    </ProductProvider>
  );
}

export default RouteApp;