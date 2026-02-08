import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-detail-container">
        <div className="product-not-found">
          <h1>Product Not Found</h1>
          <p>Sorry, we couldn't find the product you're looking for.</p>
          <Link to="/" className="back-button">← Back to Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <div className="product-detail-content">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back to Products
        </button>

        <div className="product-detail-grid">
          <div className="product-detail-image">
            <div className={`product-large-image placeholder-${product.type}`}>
              {product.type === 'deck' && '🛹'}
              {product.type === 'apparel' && '🧢'}
              {product.type === 'hardware' && '⚙️'}
              {product.type === 'magazine' && '📖'}
            </div>
          </div>

          <div className="product-detail-info">
            <div className="product-brand">{product.brand}</div>
            <h1 className="product-detail-title">{product.name}</h1>
            <p className="product-detail-price">{product.price}</p>

            <div className="product-specs">
              <div className="spec-item">
                <span className="spec-label">Size:</span>
                <span className="spec-value">{product.size}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Type:</span>
                <span className="spec-value">{product.type}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Brand:</span>
                <span className="spec-value">{product.brand}</span>
              </div>
            </div>

            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="product-actions">
              <button className="add-to-cart-button">Add to Cart</button>
              <button className="wishlist-button">♥ Add to Wishlist</button>
            </div>

            <div className="product-features">
              <h4>Features</h4>
              <ul>
                {product.type === 'deck' && (
                  <>
                    <li>7-ply maple construction</li>
                    <li>Professional grade quality</li>
                    <li>Suitable for all skill levels</li>
                    <li>Ships assembled or unassembled</li>
                  </>
                )}
                {product.type === 'hardware' && (
                  <>
                    <li>High-speed performance</li>
                    <li>Durable construction</li>
                    <li>Easy to maintain</li>
                    <li>Fits standard setups</li>
                  </>
                )}
                {product.type === 'apparel' && (
                  <>
                    <li>Premium materials</li>
                    <li>Comfortable fit</li>
                    <li>Unique design</li>
                    <li>Machine washable</li>
                  </>
                )}
                {product.type === 'magazine' && (
                  <>
                    <li>Full color print</li>
                    <li>Exclusive content</li>
                    <li>Collector's edition</li>
                    <li>Premium paper quality</li>
                  </>
                )}
              </ul>
            </div>

            <div className="shipping-info">
              <p>✓ Free shipping on domestic orders</p>
              <p>✓ Ships same day if ordered by 3pm PST</p>
              <p>✓ 30-day return policy</p>
            </div>
          </div>
        </div>

        <div className="related-products">
          <h2>You May Also Like</h2>
          <div className="related-grid">
            {products
              .filter(p => p.type === product.type && p.id !== product.id)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Link 
                  key={relatedProduct.id} 
                  to={`/product/${relatedProduct.id}`}
                  className="product-card-link"
                >
                  <div className="product-card">
                    <div className="product-image">
                      <div className={`placeholder-${relatedProduct.type}`}>
                        {relatedProduct.type === 'deck' && '🛹'}
                        {relatedProduct.type === 'apparel' && '🧢'}
                        {relatedProduct.type === 'hardware' && '⚙️'}
                        {relatedProduct.type === 'magazine' && '📖'}
                      </div>
                    </div>
                    <h3>{relatedProduct.name}</h3>
                    <p className="price">{relatedProduct.price}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
