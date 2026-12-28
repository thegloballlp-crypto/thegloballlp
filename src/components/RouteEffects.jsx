import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { NOT_FOUND, PAGES, normalizePath, pageUrl } from "../constants/seo";

// Updates (or creates, or removes when value is null) one tag in <head>.
const setTag = (tag, key, name, attribute, value) => {
  let element = document.head.querySelector(`${tag}[${key}="${name}"]`);
  if (value === null) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement(tag);
    element.setAttribute(key, name);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
};

// Scrolls to top and updates the page metadata on every navigation.
const RouteEffects = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const path = normalizePath(pathname);
    const known = Object.hasOwn(PAGES, path);
    const { title, description } = known ? PAGES[path] : NOT_FOUND;
    const url = known ? pageUrl(path) : null;
    document.title = title;
    setTag("meta", "name", "description", "content", description);
    setTag("meta", "name", "robots", "content", known ? "index, follow, max-image-preview:large" : "noindex");
    setTag("link", "rel", "canonical", "href", url);
    setTag("meta", "property", "og:url", "content", url);
    setTag("meta", "property", "og:title", "content", title);
    setTag("meta", "property", "og:description", "content", description);
  }, [pathname]);
  return null;
};

export default RouteEffects;
