import { Link } from 'react-router-dom';
import { products } from '../data/products';

function ProductList() {
  return (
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
          {products.map((product) => (
            <Link 
              key={product.id} 
              to={`/product/${product.id}`} 
              className="product-card-link"
            >
              <div className="product-card">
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
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default ProductList;
