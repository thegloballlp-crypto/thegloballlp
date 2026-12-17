import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TITLES = {
  "/": "Jute Tote Bags Manufacturer | Global Production and Distribution LLP",
  "/product": "Tote Bag Catalogue | Global Production and Distribution LLP",
  "/contact": "Contact & Custom Orders | Global Production and Distribution LLP",
  "/terms": "Terms & Conditions | Global Production and Distribution LLP",
};

// Scrolls to top and updates the document title on every navigation.
const RouteEffects = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = TITLES[pathname] ?? "Page not found | Global Production and Distribution LLP";
  }, [pathname]);
  return null;
};

export default RouteEffects;
