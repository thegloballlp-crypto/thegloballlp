import "./App.css";
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RouteEffects from "./components/RouteEffects";
import { categories, categoryPath } from "./constants/categories";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Product = lazy(() => import("./pages/Product"));
const Category = lazy(() => import("./pages/Category"));
const NotFound = lazy(() => import("./pages/Error"));

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <RouteEffects />
      <Navbar />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/terms" element={<About />} />
          <Route path="/t&c" element={<Navigate to="/terms" replace />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product" element={<Product />} />
          {categories.map((category) => (
            <Route key={category.id} path={categoryPath(category)} element={<Category category={category} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default App;
