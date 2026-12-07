import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch products from API
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error:", error);
        setLoading(false);
      });
  }, []);

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || product.category === category;

    return matchSearch && matchCategory;
  });

  // Add to cart
  const addToCart = () => {
    setCart(cart + 1);
  };

  return (
    <div>
      <nav className="navbar">
        <a href="#" className="brand">
          LUXORA<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? "show-menu" : ""}`}>
          <a href="#">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-right">
          <div className="nav-cart">
            Cart <span>{cart}</span>
          </div>

          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">NEW COLLECTION 2026</span>

          <h1>
            Discover Your
            <br />
            Perfect <span>Style.</span>
          </h1>

          <p>
            Explore our exclusive collection of premium products
            designed to make every moment special.
          </p>

          <a href="#products" className="shop-button">
            EXPLORE COLLECTION
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
            alt="Fashion collection"
          />
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <span>✦</span>
          <div>
            <h3>Premium Quality</h3>
            <p>Carefully selected products</p>
          </div>
        </div>

        <div className="feature">
          <span>♡</span>
          <div>
            <h3>Unique Collection</h3>
            <p>Style made for everyone</p>
          </div>
        </div>

        <div className="feature">
          <span>✓</span>
          <div>
            <h3>Easy Shopping</h3>
            <p>A simple shopping experience</p>
          </div>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <span>OUR PRODUCTS</span>
          <h2>Explore Collection</h2>
          <p>Find something special for yourself.</p>
        </div>

        <div className="product-controls">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="category-buttons">
            <button
              className={category === "All" ? "selected" : ""}
              onClick={() => setCategory("All")}
            >
              All
            </button>

            <button
              className={category === "beauty" ? "selected" : ""}
              onClick={() => setCategory("beauty")}
            >
              Beauty
            </button>

            <button
              className={category === "furniture" ? "selected" : ""}
              onClick={() => setCategory("furniture")}
            >
              Furniture
            </button>

            <button
              className={category === "fragrances" ? "selected" : ""}
              onClick={() => setCategory("fragrances")}
            >
              Fragrances
            </button>
          </div>
        </div>

        {loading ? (
          <h3 className="no-products">Loading products...</h3>
        ) : (
          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div className="product-card" key={product.id}>
                  <div className="product-image">
                    <img src={product.thumbnail} alt={product.title} />
                    <span className="product-tag">
                      {product.category}
                    </span>
                  </div>

                  <div className="product-info">
                    <span>★ {product.rating}</span>
                    <h3>{product.title}</h3>

                    <div className="product-bottom">
                      <h4>${product.price}</h4>

                      <button onClick={addToCart}>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-products">No products found.</p>
            )}
          </div>
        )}
      </section>

      <section className="about-section" id="about">
        <span>ABOUT LUXORA</span>
        <h2>Shopping Made Special</h2>
        <p>
          We bring you a carefully selected collection of products
          with quality, style and a smooth shopping experience.
        </p>
      </section>

      <footer className="store-footer">
        <h2>LUXORA.</h2>
        <p>Discover your perfect style with us.</p>
        <span>© 2026 LUXORA. All Rights Reserved.</span>
      </footer>
    </div>
  );
}

export default App;