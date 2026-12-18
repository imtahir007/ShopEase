import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Auth({ mode }) {
  const isSignup = mode === "signup";
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const { login, signup } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { if (isSignup) await signup(name, email, password); else await login(email, password);
      navigate(location.state?.from || "/products", { replace: true });
    } catch (err) { setError(err.response?.data?.message || "Something went wrong. Check the backend."); }
    finally { setBusy(false); }
  }
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}>
    <span className="eyebrow">WELCOME TO SHOPEASE</span><h1>{isSignup ? "Create account" : "Welcome back"}</h1>
    <p>{isSignup ? "Sign up to start shopping." : "Login to continue shopping."}</p>
    {isSignup && <label>Full name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Your name" /></label>}
    <label>Email address<input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
    <label>Password<input required minLength="6" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" /></label>
    {error && <p className="error">{error}</p>}<button disabled={busy} className="btn btn-primary full">{busy ? "Please wait..." : isSignup ? "Create account" : "Login"}</button>
    <p className="auth-switch">{isSignup ? "Already registered?" : "New to ShopEase?"} <Link to={isSignup ? "/login" : "/signup"}>{isSignup ? "Login" : "Create an account"}</Link></p>
  </form></main>;
}
