import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const linkClass = ({ isActive }) => isActive ? "nav-link active" : "nav-link";

  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="ShopEase home">shop<span>ease</span><i>.</i></Link>
      <nav aria-label="Main navigation">
        <NavLink className={linkClass} end to="/">Home</NavLink>
        <NavLink className={linkClass} to="/products">Shop</NavLink>
        {user && <NavLink className={linkClass} to="/cart">Cart</NavLink>}
        {user && <NavLink className={linkClass} to="/orders">Orders</NavLink>}
      </nav>
      <div className="nav-account">
        {user ? (
          <>
            <span className="welcome">Hi, {user.name?.split(" ")[0]}</span>
            <button type="button" className="btn btn-outline btn-small" onClick={logout}>Sign out</button>
          </>
        ) : (
          <>
            <Link className="nav-login" to="/login">Log in</Link>
            <Link className="btn btn-primary btn-small" to="/signup">Get started <span aria-hidden="true">↗</span></Link>
          </>
        )}
      </div>
    </header>
  );
}
