import './App.css';

function App() {
  const products = [
    { name: 'Bacon - Miller', price: '$59.95', type: 'deck' },
    { name: 'Bacon - BroFrangst', price: '$59.95', type: 'deck' },
    { name: 'Bacon - Nose Kating', price: '$64.95', type: 'deck' },
    { name: 'Bacon - Nose Moking', price: '$64.95', type: 'deck' },
    { name: 'Bacon - Beardman', price: '$64.95', type: 'deck' },
    { name: 'Bacon - Mullet', price: '$64.95', type: 'deck' },
    { name: 'Bacon - Corndog', price: '$64.95', type: 'deck' },
    { name: 'Skate Jawn - Sewer Cap Pattern Beanie', price: '$34.95', type: 'apparel' },
    { name: '11:11 Bearings Black', price: '$15.99', type: 'hardware' },
    { name: 'Skate Jawn Mag', price: '$2.00', type: 'magazine' },
    { name: 'Skate Jawn 2025 Photo Issue', price: '$8.00', type: 'magazine' },
    { name: 'EDGLRD - BARRIO TRISTE #001 - 8.0', price: '$74.95', type: 'deck' },
  ];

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

      {/* Main Content */}
      <div className="content-wrapper">
        <aside className="sidebar">
          <div className="search-box">
            <h3>Search the Entire Catalog</h3>
            <div className="search-input">
              <input type="text" placeholder="Search products" />
              <span className="search-icon">🔍</span>
            </div>
          </div>

          <div className="filter-section">
            <h4>Search by phrase ▴</h4>
            <input type="text" placeholder="Keyword or phrase" />
          </div>

          <div className="filter-section">
            <h4>Size ▴</h4>
            <div className="filter-options">
              <label><input type="checkbox" /> 2E-10 <span>1</span></label>
              <label><input type="checkbox" /> 2E-10.5 <span>1</span></label>
              <label><input type="checkbox" /> 2E-11 <span>1</span></label>
              <label><input type="checkbox" /> 2E-11.5 <span>1</span></label>
              <label><input type="checkbox" /> 2E-12 <span>1</span></label>
              <label><input type="checkbox" /> 2E-13 <span>1</span></label>
            </div>
          </div>

          <div className="filter-section">
            <h4>Brand ▴</h4>
            <div className="filter-options">
              <label><input type="checkbox" /> 11:11 <span>1</span></label>
              <label><input type="checkbox" /> Ace Trucks <span>2</span></label>
              <label><input type="checkbox" /> Bacon Skateboards <span>14</span></label>
            </div>
          </div>
        </aside>

        <main className="main-content">
          <div className="page-header">
            <div>
              <h1>NEW ITEMS</h1>
              <div className="breadcrumb">Store / New Items</div>
            </div>
            <div className="sort-options">
              <button>REFINE BY ▾</button>
              <button>SORT BY ▾</button>
            </div>
          </div>

          <div className="product-grid">
            {products.map((product, index) => (
              <div key={index} className="product-card">
                <div className="product-image">
                  <div className={`placeholder-${product.type}`}>
                    {product.type === 'deck' && '🛹'}
                    {product.type === 'apparel' && '🧢'}
                    {product.type === 'hardware' && '⚙️'}
                    {product.type === 'magazine' && '📖'}
                  </div>
                </div>
                <h3>{product.name}</h3>
                <p className="price">{product.price}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
