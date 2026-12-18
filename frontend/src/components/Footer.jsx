import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link to="/" aria-label="ShopEase home"><strong>shop<span>ease</span>.</strong></Link>
        <p>Good things. Better finds. Everyday.</p>
      </div>
      <small>© {new Date().getFullYear()} ShopEase · Built for better everyday shopping</small>
    </footer>
  );
}
