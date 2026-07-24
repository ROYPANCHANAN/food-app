import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

import Splash from './components/Splash';
import NavigationBar from './components/NavigationBar';
import FooterNav from './components/FooterNav';
import Home from './components/Home';
import Categories from './components/Categories';
import Restaurants from './components/Restaurants';
import RestaurantDetails from './components/RestaurantDetails';
import FoodCard from './components/FoodCard';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderTracking from './components/OrderTracking';
import AIChat from './components/AIChat';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import Reviews from './components/Reviews';
import Contact from './components/Contact';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <Splash onFinish={() => setShowSplash(false)} />;
  }

  return (
    <Router>
      <CartProvider>
        <div className="App">
          <NavigationBar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/restaurant-details/:id" element={<RestaurantDetails />} />
            <Route path="/food-card" element={<FoodCardDemo />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<OrderTracking />} />
            <Route path="/ai-chat" element={<AIChat />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <FooterNav />
        </div>
      </CartProvider>
    </Router>
  );
}

// Demo component to show FoodCard
const FoodCardDemo = () => {
  const sampleItems = [
    { id: 1, name: 'Margherita Pizza', price: 14.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300', rating: 4.8, description: 'Fresh mozzarella, basil', discount: 20, originalPrice: 18.99 },
    { id: 2, name: 'Wagyu Burger', price: 22.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300', rating: 4.9, description: 'Premium wagyu patty', discount: 10, originalPrice: 25.99 },
    { id: 3, name: 'Chicken Biryani', price: 16.99, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', rating: 4.9, description: 'Aromatic basmati rice' },
    { id: 4, name: 'Tiramisu', price: 8.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300', rating: 4.8, description: 'Classic Italian dessert' },
    { id: 5, name: 'Kung Pao Chicken', price: 15.99, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300', rating: 4.6, description: 'Spicy stir-fried chicken' },
    { id: 6, name: 'Greek Salad', price: 12.99, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300', rating: 4.6, description: 'Fresh Greek salad' },
  ];

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 80 }}>
      <div className="container">
        <h4 className="fw-bold text-white mb-4">Food Cards Demo</h4>
        <div className="row">
          {sampleItems.map(item => (
            <div key={item.id} className="col-6 col-md-4 col-lg-2 mb-3">
              <FoodCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
