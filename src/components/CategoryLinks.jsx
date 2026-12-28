import { Link } from "react-router-dom";
import { categories, categoryPath } from "../constants/categories";
import "../styles/category.css";

const CategoryLinks = ({ title, exclude }) => (
  <nav className="category-links" aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {categories.filter(({ id }) => id !== exclude).map((category) => (
        <li key={category.id}>
          <Link to={categoryPath(category)}><b>{category.label}</b><span>{category.description}</span></Link>
        </li>
      ))}
    </ul>
  </nav>
);

export default CategoryLinks;
