export default function ProductCard({ product, onAdd }) {
  const price = Number(product.price || 0);
  const image = product.imageUrl || "https://placehold.co/600x450/f1f3ef/26332d?text=ShopEase";

  return (
    <article className="product-card" data-testid="product-card">
      <div className="product-image">
        <img src={image} alt={product.name} loading="lazy" />
        <span className="product-image-tag">ShopEase pick</span>
      </div>
      <div className="product-info">
        <span className="category">{product.category || "General"}</span>
        <h3 className="product-name">{product.name}</h3>
        {product.description && <p className="product-description">{product.description}</p>}
        <div className="product-bottom">
          <strong>Rs. {price.toLocaleString("en-PK")}</strong>
          <button
            type="button"
            className="btn btn-primary btn-small"
            onClick={() => onAdd?.(product.id)}
            disabled={Number(product.stock) === 0}
            aria-label={`Add ${product.name} to cart`}
          >
            {Number(product.stock) === 0 ? "Out of stock" : "Add to cart +"}
          </button>
        </div>
      </div>
    </article>
  );
}
