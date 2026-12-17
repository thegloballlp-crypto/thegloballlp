import { about } from "../constants/about";
import "../styles/about.css";
import aboutImage from "../constants/images/IMG-20250123-WA0019.jpg";

const About = () => {
  return (
    <main id="main" className="terms-page">
      <section className="terms-hero">
        <div><p className="eyebrow">Before we make it yours</p><h1>A few good<br /><em>things to know.</em></h1></div>
        <img src={aboutImage} alt="Jute tote bag detail" />
      </section>
      <section className="terms-intro"><p className="eyebrow">Catalogue notes / 2025</p><h2>Clear terms make<br />better partnerships.</h2><p>Our bags are made for thoughtful orders, from a single sample to a fully customised collection. Here is how we work together.</p></section>
      <section className="terms-list"><div className="terms-list__label"><span>01</span><h2>Order & payment</h2></div><div>{about.slice(0, 10).map((item) => <p key={item}>{item.replace(/^\*\s*/, "")}</p>)}</div></section>
      <section className="terms-list terms-list--alt"><div className="terms-list__label"><span>02</span><h2>Making & delivery</h2></div><div>{about.slice(10, 20).map((item) => <p key={item}>{item.replace(/^\*\s*/, "")}</p>)}</div></section>
      <section className="terms-list"><div className="terms-list__label"><span>03</span><h2>Quality & responsibility</h2></div><div>{about.slice(20).map((item) => <p key={item}>{item.replace(/^\*\s*/, "")}</p>)}</div></section>
      <section className="terms-note"><h2>Natural variation<br />is part of the charm.</h2><p>Jute is a living, tactile material. Small differences in texture, colour and print are signs of the making process, not imperfections.</p></section>
    </main>
  );
};

export default About;
