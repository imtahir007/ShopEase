import { useEffect, useState } from "react";

export default function ProductCard({ product, onAdd, adding = false }) {
  const price = Number(product.price || 0);

  const image =
    product.imageUrl ||
    "https://placehold.co/600x450/e9efff/263b66?text=ShopEase";

  const stock = Number(product.stock ?? 0);
  const available = stock > 0;

  const [quickView, setQuickView] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const [added, setAdded] = useState(false);

  const wishlistKey = "shopease_wishlist";

  // Check saved wishlist
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(wishlistKey) || "[]"
      );

      setWishlist(
        saved.some((item) => String(item.id) === String(product.id))
      );
    } catch {
      setWishlist(false);
    }
  }, [product.id]);

  // Toggle wishlist
  function toggleWishlist() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(wishlistKey) || "[]"
      );

      let updated;

      if (wishlist) {
        updated = saved.filter(
          (item) => String(item.id) !== String(product.id)
        );
      } else {
        updated = [
          ...saved.filter(
            (item) => String(item.id) !== String(product.id)
          ),
          {
            id: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl,
            category: product.category
          }
        ];
      }

      localStorage.setItem(wishlistKey, JSON.stringify(updated));
      setWishlist(!wishlist);

    } catch (error) {
      console.error("Wishlist error:", error);
    }
  }

  // Add product
  async function handleAdd() {
    if (!onAdd || !available || adding) return;

    setAdded(false);

    try {
      await onAdd(product.id);
      setAdded(true);

      setTimeout(() => {
        setAdded(false);
      }, 2000);

    } catch (error) {
      console.error("Add to cart error:", error);
    }
  }

  return (
    <>
      <article className="product-card" data-testid="product-card">

        <div className="product-image">

          <img
            src={image}
            alt={product.name}
            loading="lazy"
          />

          <span className="product-image-tag">
            {product.category || "General"}
          </span>

          <button
            type="button"
            className={`wishlist-button ${wishlist ? "selected" : ""}`}
            onClick={toggleWishlist}
            aria-label={wishlist ? "Remove from wishlist" : "Add to wishlist"}
            title={wishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            {wishlist ? "♥" : "♡"}
          </button>

          <button
            type="button"
            className="quick-view-button"
            onClick={() => setQuickView(true)}
          >
            Quick View ↗
          </button>

        </div>

        <div className="product-info">

          <span className="category">
            {product.category || "General"}
          </span>

          <h3 className="product-name">
            {product.name}
          </h3>

          {product.description && (
            <p className="product-description">
              {product.description}
            </p>
          )}

          <div className="stock-indicator">
            <span className={available ? "stock-dot" : "stock-dot unavailable"} />
            {available
              ? `${stock} available`
              : "Currently unavailable"}
          </div>

          <div className="product-bottom">

            <strong>
              Rs. {price.toLocaleString("en-PK")}
            </strong>

            <button
              type="button"
              className="btn btn-primary btn-small"
              onClick={handleAdd}
              disabled={!available || adding}
              aria-label={`Add ${product.name} to cart`}
            >
              {!available
                ? "Out of stock"
                : adding
                  ? "Adding..."
                  : added
                    ? "Added ✓"
                    : "Add to cart +"}
            </button>

          </div>

        </div>
      </article>

      {/* QUICK VIEW MODAL */}
      {quickView && (
        <div
          className="quick-view-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setQuickView(false);
            }
          }}
        >

          <section
            className="quick-view-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Product details"
          >

            <button
              type="button"
              className="quick-close"
              onClick={() => setQuickView(false)}
              aria-label="Close product details"
            >
              ×
            </button>

            <div className="quick-view-content">

              <div className="quick-view-image">
                <img src={image} alt={product.name} />
              </div>

              <div className="quick-view-details">

                <span className="eyebrow">
                  PRODUCT DETAILS
                </span>

                <h2>{product.name}</h2>

                <span className="category">
                  {product.category || "General"}
                </span>

                <h3 className="quick-price">
                  Rs. {price.toLocaleString("en-PK")}
                </h3>

                <p>
                  {product.description ||
                    "Explore this product from the ShopEase collection."}
                </p>

                <div className="quick-stock">
                  <span className={available ? "stock-dot" : "stock-dot unavailable"} />
                  {available
                    ? `${stock} items available`
                    : "Currently unavailable"}
                </div>

                <button
                  type="button"
                  className="btn btn-primary full"
                  disabled={!available || adding}
                  onClick={async () => {
                    await handleAdd();
                  }}
                >
                  {!available
                    ? "Out of stock"
                    : adding
                      ? "Adding..."
                      : added
                        ? "Added to cart ✓"
                        : "Add to cart +"}
                </button>

                <button
                  type="button"
                  className="btn btn-outline full wishlist-modal-button"
                  onClick={toggleWishlist}
                >
                  {wishlist ? "♥ Remove from wishlist" : "♡ Save to wishlist"}
                </button>

              </div>

            </div>

          </section>
        </div>
      )}

    </>
  );
}