import { Link } from "react-router-dom";
import "../styles/error.css";

const NotFound = () => (
  <main id="main" className="not-found">
    <p className="not-found__code">404</p>
    <h1>This tote isn&apos;t<br />on our shelf.</h1>
    <p>The page you were looking for has moved or never existed.</p>
    <Link to="/product">Browse the catalogue <span aria-hidden="true">↗</span></Link>
  </main>
);

export default NotFound;
