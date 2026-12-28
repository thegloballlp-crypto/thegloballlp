import { Link } from "react-router-dom";
import "../styles/home.css";
import { allCatalogueProducts, giftAndDesigner, officeAndLaptop, goldenArtTotes, sideBags } from "../constants/catalogueByCategory";
import { categoryPathById } from "../constants/categories";
import ImageCollege from "../components/ImageCollege";
import heroImage from "../constants/images/IMG-20250123-WA0015.jpg";
import statementImage from "../constants/images/IMG-20250123-WA0016.jpg";

const Home = () => {
  return (
    <main id="main" className="home-page">
      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">Jute bags / made with intention</p>
          <h1>Good design<br /><em>goes places.</em></h1>
          <p>Reusable jute tote bags with a natural soul and a distinctly original point of view.</p>
          <Link className="home-link" to="/product">View the collection <span>↗</span></Link>
        </div>
        <div className="home-hero__image">
          <img src={heroImage} alt="Featured jute tote bag from the collection" width="1287" height="1222" fetchPriority="high" decoding="async" />
          <span className="hero-stamp"><b>Carry</b><br />better</span>
        </div>
      </section>

      <ul className="trust-strip" aria-label="Why choose us">
        <li><b>Custom printing</b><span>Your logo, colours and handle style.</span></li>
        <li><b>Bulk &amp; export</b><span>Export-quality packing and documentation.</span></li>
        <li><b>Natural jute</b><span>Reusable, plastic-free and built to last.</span></li>
        <li><b>Inspected</b><span>Every order is quality checked before dispatch.</span></li>
      </ul>

      <section className="home-statement">
        <div className="home-statement__copy">
          <p className="eyebrow">The collection</p>
          <h2>Not just a bag.<br />A daily <em>ritual.</em></h2>
          <p>From expressive gifting to dependable workday carry, every style is made to be used, reused and remembered.</p>
        </div>
        <figure className="home-statement__image">
          <img src={statementImage} alt="Jute tote bag from the everyday collection" loading="lazy" decoding="async" />
          <figcaption>Natural texture / considered detail</figcaption>
        </figure>
      </section>

      <section className="home-category home-category--warm">
        <div className="home-category__intro"><p className="eyebrow">01 / Gift & designer</p><h2>Colour that<br /><em>travels.</em></h2><Link to={categoryPathById("gift")}>Explore gift bags ↗</Link></div>
        <ImageCollege products={giftAndDesigner.slice(0, 4)} noun="designer jute gift bag" showLabels={false} />
      </section>
      <section className="home-category home-category--light">
        <ImageCollege products={officeAndLaptop.slice(0, 4)} noun="jute office bag" showLabels={false} />
        <div className="home-category__intro"><p className="eyebrow">02 / Office & laptop</p><h2>Work, with<br /><em>good taste.</em></h2><Link to={categoryPathById("office")}>Explore office bags ↗</Link></div>
      </section>
      <section className="home-category home-category--dark">
        <div className="home-category__intro"><p className="eyebrow">03 / Black & gold art</p><h2>Carry a<br /><em>conversation.</em></h2><Link to={categoryPathById("golden")}>Explore art bags ↗</Link></div>
        <ImageCollege products={[...goldenArtTotes, sideBags[0]]} noun="jute art tote bag" showLabels={false} />
      </section>

      <section className="home-process" aria-labelledby="process-title">
        <p className="eyebrow">How custom orders work</p>
        <h2 id="process-title">From idea to <em>doorstep</em> in four steps.</h2>
        <ol>
          <li><h3>Choose</h3><p>Pick a style from the catalogue or describe your own.</p></li>
          <li><h3>Approve</h3><p>Share your artwork and approve the final design.</p></li>
          <li><h3>Make</h3><p>Crafted and quality checked, typically in 10–20 working days.</p></li>
          <li><h3>Deliver</h3><p>Packed for domestic or export shipping, right to your door.</p></li>
        </ol>
      </section>

      <section className="home-footer-cta"><p className="eyebrow">The full catalogue</p><h2>Find the one<br />you&apos;ll reach for.</h2><Link className="home-link" to="/product">See all {allCatalogueProducts.length} designs <span>↗</span></Link></section>
    </main>
  );
};

export default Home;
