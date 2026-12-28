import { Link } from "react-router-dom";
import CategoryLinks from "../components/CategoryLinks";
import ProductCard from "../components/ProductCard";
import { allCatalogueProducts } from "../constants/catalogueByCategory";
import "../styles/product.css";
import "../styles/category.css";

const Category = ({ category }) => {
  const products = allCatalogueProducts.filter((product) => product.category === category.id);
  return (
    <main id="main" className="product-page category-page">
      <section className="category-hero">
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to="/product">Catalogue</Link> / <span aria-current="page">{category.label}</span>
          </nav>
          <h1>{category.heading} <em>{category.accent}</em></h1>
          <p>{category.intro}</p>
          <Link className="button button--dark" to="/contact">Request a quote <span>↗</span></Link>
        </div>
        <img src={products[0].image} alt={`${products[0].detail}, ${products[0].noun}`} fetchPriority="high" decoding="async" />
      </section>

      <p className="result-count">{products.length} designs</p>
      <section className="product-grid" aria-label={`${category.label} designs`}>
        {products.map((product) => <ProductCard key={product.id} product={product} note={product.detail} />)}
      </section>

      <section className="category-info">
        <div><h2>About this range</h2><p>{category.details}</p></div>
        <div><h2>Good for</h2><ul>{category.uses.map((use) => <li key={use}>{use}</li>)}</ul></div>
        <div>
          <h2>Ordering</h2>
          <p>Logo printing, size, colour and handle type can be customised. Ready stock usually leaves in 3–7 working days and custom orders in 10–20. Minimum quantities apply to custom and bulk orders. <Link to="/terms">See full terms</Link></p>
        </div>
      </section>

      <CategoryLinks title="More from the catalogue" exclude={category.id} />

      <section className="catalogue-cta">
        <div>
          <p className="eyebrow">Custom and bulk orders</p>
          <h2>Let&apos;s make it yours.</h2>
        </div>
        <Link className="button button--light" to="/contact">Talk to our team <span>↗</span></Link>
      </section>
    </main>
  );
};

export default Category;
