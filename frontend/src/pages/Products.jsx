import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";

export default function Products() {
  const location = useLocation();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // Read homepage search and category selection
  const [search, setSearch] = useState(
    location.state?.initialSearch || ""
  );

  const [category, setCategory] = useState(
    location.state?.initialCategory || ""
  );

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [addingId, setAddingId] = useState(null);

  const { user } = useAuth();

  // Fetch available categories
  useEffect(() => {
    api.get("/products/categories")
      .then((response) => {
        const fetchedCategories = response.data || [];
        setCategories(fetchedCategories);

        // Match homepage category with actual database category
        if (location.state?.initialCategory) {
          const matched = fetchedCategories.find(
            (item) =>
              String(item).toLowerCase() ===
              String(location.state.initialCategory).toLowerCase()
          );

          if (matched) {
            setCategory(matched);
          } else {
            setCategory("");
          }
        }
      })
      .catch((err) => {
        console.error("Categories loading error:", err);
      });
  }, []);

  // Load products from backend
  async function loadProducts() {
    if (
      minPrice !== "" &&
      maxPrice !== "" &&
      Number(minPrice) > Number(maxPrice)
    ) {
      setProducts([]);
      setMessage("Minimum price cannot be greater than maximum price.");
      setPages(1);
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const { data } = await api.get("/products", {
        params: {
          search,
          category,
          minPrice: minPrice || 0,
          maxPrice: maxPrice || 99999999.99,
          sort,
          page
        }
      });

      setProducts(data.products || []);
      setPages(Math.max(1, Number(data.pages) || 1));

    } catch (err) {
      console.error("Products loading error:", err);
      setProducts([]);

      setMessage(
        err.response?.data?.message ||
        "Products could not load. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  }

  // Debounced search and filter requests
  useEffect(() => {
    const timer = setTimeout(() => {
      loadProducts();
    }, 350);

    return () => clearTimeout(timer);
  }, [search, category, minPrice, maxPrice, sort, page]);

  // Add product to cart
  async function addToCart(productId) {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      setAddingId(productId);
      setMessage("");

      await api.post("/cart", {
        productId,
        quantity: 1
      });

      setMessage("Product successfully added to your cart.");

    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        "Could not add product to cart."
      );
    } finally {
      setAddingId(null);
    }
  }

  // Reset all filters
  function clearFilters() {
    setSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setPage(1);
    setMessage("");
  }

  // Numbered pagination
  const pageNumbers = Array.from(
    { length: pages },
    (_, index) => index + 1
  ).filter(
    (number) =>
      number === 1 ||
      number === pages ||
      Math.abs(number - page) <= 1
  );

  return (
    <main className="page products-page">

      {/* PAGE INTRO */}
      <div className="page-heading">
        <div>
          <span className="eyebrow">
            DISCOVER YOUR NEXT FAVOURITE
          </span>

          <h1>Explore collection.</h1>

          <p>
            Search, compare and discover products
            selected for your everyday needs.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-outline"
          onClick={clearFilters}
        >
          ↻ Reset filters
        </button>
      </div>

      {/* SEARCH AND FILTERS */}
      <section className="catalog-panel">

        <div className="catalog-top">
          <div>
            <span className="eyebrow">FIND YOUR PRODUCT</span>
            <h3>What are you looking for?</h3>
          </div>

          <span className="catalog-label">
            SHOPease / COLLECTION
          </span>
        </div>

        <div className="catalog-tools">

          <input
            type="search"
            aria-label="Search products"
            placeholder="Search by product name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All categories</option>

            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            aria-label="Minimum price"
            placeholder="Min price (Rs.)"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPage(1);
            }}
          />

          <input
            type="number"
            min="0"
            aria-label="Maximum price"
            placeholder="Max price (Rs.)"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPage(1);
            }}
          />

          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="newest">Latest arrivals</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="popular">Most popular</option>
          </select>

        </div>

        <div className="active-filters">
          <span>FILTERS</span>

          {category && <span>{category}</span>}
          {minPrice && <span>Min: Rs. {minPrice}</span>}
          {maxPrice && <span>Max: Rs. {maxPrice}</span>}
          {search && <span>Search: {search}</span>}
        </div>

      </section>

      {/* RESULTS HEADER */}
      <div className="results-heading">
        <div>
          <h2>Products for you</h2>
          <p>
            {loading
              ? "Updating your collection..."
              : "Explore the available collection."}
          </p>
        </div>

        <span className="results-status">
          {loading ? "Loading..." : `${products.length} products`}
        </span>
      </div>

      {/* FEEDBACK */}
      {message && (
        <div className="notice" role="status">
          {message}
        </div>
      )}

      {/* PRODUCT GRID */}
      <section className="product-grid">

        {loading ? (
          <div className="empty">
            <div className="loading-symbol">✳</div>
            <h3>Finding your products...</h3>
            <p>Please wait while we update your collection.</p>
          </div>

        ) : products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={addToCart}
              adding={addingId === product.id}
            />
          ))

        ) : (
          <div className="empty">
            <div className="loading-symbol">⌕</div>
            <h3>No products found</h3>
            <p>
              Try another search term or adjust your filters.
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={clearFilters}
            >
              Clear all filters
            </button>
          </div>
        )}

      </section>

      {/* PAGINATION */}
      {!loading && products.length > 0 && (
        <div className="pagination">

          <button
            type="button"
            className="btn btn-outline"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            ← Previous
          </button>

          <div className="page-numbers">
            {pageNumbers.map((number) => (
              <button
                type="button"
                key={number}
                className={
                  page === number
                    ? "page-number active"
                    : "page-number"
                }
                onClick={() => setPage(number)}
              >
                {number}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-outline"
            disabled={page >= pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next →
          </button>

        </div>
      )}

    </main>
  );
}