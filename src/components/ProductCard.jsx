import { Link } from "react-router-dom";

const ProductCard = ({ product, note }) => (
  <article className="product-card">
    <div className="product-card__image">
      <span>{product.name}</span>
      <img src={product.image} alt={`${product.detail}, ${product.noun} ${product.name}`} loading="lazy" decoding="async" />
    </div>
    <div className="product-card__details">
      <p>{note}</p>
      <h3>{product.name}</h3>
      <Link to={`/contact?product=${encodeURIComponent(product.id)}`} aria-label={`Enquire about ${product.name}`}>Enquire <span>↗</span></Link>
    </div>
  </article>
);

export default ProductCard;
