
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  async function loadProducts() {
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
      setPages(data.pages || 1);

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

  useEffect(() => {
    api.get("/products/categories")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((err) => {
        console.error("Categories loading error:", err);
      });
  }, []);

  useEffect(() => {
    loadProducts();
  }, [search, category, minPrice, maxPrice, sort, page]);

  async function addToCart(productId) {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      await api.post("/cart", {
        productId,
        quantity: 1
      });

      setMessage("Product added to your cart.");

    } catch (err) {
      setMessage(
        err.response?.data?.message || "Could not add product."
      );
    }
  }

  return (
    <main className="page">

      <div className="page-heading">
        <div>
          <span className="eyebrow">THE COLLECTION</span>
          <h1>All products</h1>
          <p>Browse our latest finds and everyday essentials.</p>
        </div>
      </div>

      <section className="catalog-tools">

        <input
          aria-label="Search products"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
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
          placeholder="Min Rs."
          value={minPrice}
          onChange={(e) => {
            setMinPrice(e.target.value);
            setPage(1);
          }}
        />

        <input
          type="number"
          min="0"
          placeholder="Max Rs."
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(e.target.value);
            setPage(1);
          }}
        />

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="popular">Most popular</option>
        </select>

      </section>

      {message && <p className="notice">{message}</p>}

      <section className="product-grid">

        {loading ? (
          <p className="empty">Loading products...</p>
        ) : products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={addToCart}
            />
          ))
        ) : (
          !message && (
            <p className="empty">
              No products found. Try changing your search or filters.
            </p>
          )
        )}

      </section>

      <div className="pagination">

        <button
          className="btn btn-outline"
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Previous
        </button>

        <span>
          Page {page} of {pages}
        </span>

        <button
          className="btn btn-outline"
          disabled={page >= pages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>

      </div>

    </main>
  );
}
