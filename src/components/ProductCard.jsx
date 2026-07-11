function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="product-image">

        <img
          src={product.image}
          alt={product.name}
        />

        <span className="category-badge">
          {product.category}
        </span>

      </div>

      <div className="product-info">

        <h3>{product.name}</h3>

        <div className="rating-price">

          <span className="rating">
            {"⭐".repeat(product.rating)}
          </span>

          <span className="price">
            ₹ {product.price.toLocaleString()}
          </span>

        </div>

        <button className="view-btn">
          View Product
        </button>

      </div>

    </div>
  );
}

export default ProductCard;