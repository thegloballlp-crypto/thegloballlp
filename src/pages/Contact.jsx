import { useSearchParams } from "react-router-dom";
import "../styles/contact.css";
import contactImage from "../constants/images/IMG-20250123-WA0014.jpg";

const Contact = () => {
  const [params] = useSearchParams();
  const product = (params.get("product") || "").replace(/[^A-Za-z0-9-]/g, "").slice(0, 12);
  return (
    <main id="main" className="contact-page">
      <section className="contact-hero">
        <div>
          <p className="contact-eyebrow">Wholesale / custom / curious</p>
          <h1>Let&apos;s make<br /><em>something useful.</em></h1>
          <p>Tell us what you are looking for and our team will help you find the right tote, finish, quantity or custom direction.</p>
        </div>
        <div className="contact-hero__visual">
          <img src={contactImage} alt="Printed jute tote bag from the collection" />
          <span>Made to<br />be carried</span>
        </div>
      </section>

      <section className="contact-layout">
        <form className="contact-form" action="https://api.web3forms.com/submit" method="POST" autoComplete="on">
            <input
              type="hidden"
              name="access_key"
              value="168bc543-43ab-4408-b9b8-f2ce57164ad6"
            />
          <input type="hidden" name="subject" value="New tote bag enquiry" />
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
          <p className="contact-form__label">Start a conversation</p>
          <div className="contact-form__fields">
            <label>First name<input name="FirstName" placeholder="Your name" autoComplete="name" maxLength={80} required /></label>
            <label>Email<input type="email" name="Email" placeholder="you@company.com" autoComplete="email" maxLength={120} required /></label>
            <label>Phone number<input type="tel" name="PhoneNumber" placeholder="Your number" autoComplete="tel" inputMode="tel" pattern="[0-9+\-\s()]{7,20}" maxLength={20} required /></label>
            <label className="contact-form__wide">What do you have in mind?<textarea name="message" placeholder="Tell us about the bag, quantity or custom idea" defaultValue={product ? `I am interested in ${product}. ` : ""} required minLength={10} maxLength={2000}></textarea></label>
          </div>
          <button type="submit" className="submit-btn">Send enquiry <span>↗</span></button>
        </form>

        <aside className="contact-details">
          <div><p className="contact-eyebrow">Reach us at</p><h2>Let&apos;s talk bags.</h2></div>
          <div className="contact-details__group"><p><a href="tel:+919289798062">+91-92897-98062</a></p><p><a href="tel:+918796376681">+91-87963-76681</a></p><p><a href="tel:+919718730972">+91-97187-30972</a></p></div>
          <address>AIC BHU, 5th Floor (Office No. 8)<br />Institute of Management Studies, Banaras Hindu University (BHU), Varanasi – 221005, Uttar Pradesh, India.</address>
          <iframe className="map-box" sandbox="allow-scripts allow-same-origin" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.983678637229!2d82.97985107545898!3d25.271134477663438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e31b7a920b513%3A0x2cb948837eeea5f8!2sAtal%20Incubation%20Centre%2C%20Banaras%20Hindu%20University!5e0!3m2!1sen!2sin!4v1783856418395!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="no-referrer" title="Our location"></iframe>
        </aside>
      </section>
    </main>
  );
};

export default Contact;
