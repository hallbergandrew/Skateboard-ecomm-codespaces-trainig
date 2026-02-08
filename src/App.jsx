import './App.css';
import { Routes, Route } from 'react-router-dom';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <div className="App">
      {/* Promo Banner */}
      <div className="promo-banner">
        * FREE SHIPPING ON DOMESTIC ORDERS - Ships same day (by 3pm PST) *
      </div>

      {/* Main Header */}
      <header className="main-header">
        <div className="logo">
          <div className="logo-circle">
            <div className="logo-text">COMMONWEALTH</div>
            <div className="logo-subtext">SKATEBOARDS</div>
            <div className="logo-year">EST 2011</div>
          </div>
        </div>
        
        <nav className="main-nav">
          <a href="#skatepark">Skatepark ▾</a>
          <a href="#camps">Camps</a>
          <a href="#events">Events ▾</a>
          <a href="#store">Store</a>
          <a href="#about">About ▾</a>
          <a href="#contact">Contact</a>
          <a href="#account">My Account</a>
        </nav>

        <div className="header-icons">
          <span>🛒</span>
          <span>📷</span>
          <span>👍</span>
          <span>▶️</span>
          <span>✉️</span>
        </div>
      </header>

      {/* Category Navigation */}
      <nav className="category-nav">
        <a href="#new">New Items</a>
        <a href="#snacks">Japanese Snacks</a>
        <a href="#sale">On Sale</a>
        <a href="#brands">All Brands</a>
        <a href="#cws8">CWS8</a>
        <a href="#hardgoods">Hardgoods ▾</a>
        <a href="#shoes">Shoes ▾</a>
        <a href="#apparel">Apparel ▾</a>
        <a href="#accessories">Accessories ▾</a>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}

export default App;
