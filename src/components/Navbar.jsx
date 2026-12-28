import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../styles/navbar.css";
import logo from "../constants/images/logo.jpg";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/product", label: "Catalogue" },
  { to: "/terms", label: "T&C" },
  { to: "/contact", label: "Contact Us" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const renderLinks = () =>
    links.map(({ to, label, end }) => (
      <li key={to}>
        <NavLink to={to} end={end}>{label}</NavLink>
      </li>
    ));

  return (
    <>
      <nav className="site-nav" aria-label="Primary">
        <div className="logo">
          <Link to="/" aria-label="Global Production and Distribution home">
            <img src={logo} alt="" width="50" height="50" />
          </Link>
          <span className="logo-name">GLOBAL<br />PRODUCTION</span>
        </div>
        <ul>{renderLinks()}</ul>
        <Link className="nav-catalogue-link" to="/product"><span>Catalogue</span><b aria-hidden="true">↗</b></Link>
        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`hamburger ${open ? "hamburger-active" : ""}`}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </button>
      </nav>
      <div id="mobile-menu" className={`menubar ${open ? "menubar-active" : ""}`} inert={!open ? "" : undefined}>
        <ul>{renderLinks()}</ul>
      </div>
      {open && <div className="menu-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
    </>
  );
};

export default Navbar;
