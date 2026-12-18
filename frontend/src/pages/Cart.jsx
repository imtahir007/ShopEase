import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
export default function Cart() {
  const [items, setItems] = useState([]); const [error, setError] = useState(""); const navigate = useNavigate();
  async function load() { try { const { data } = await api.get("/cart"); setItems(data); } catch { setError("Could not load cart."); } }
  useEffect(() => { load(); }, []);
  async function update(id, quantity) { try { await api.put(`/cart/${id}`, { quantity }); load(); } catch (e) { setError(e.response?.data?.message || "Update failed."); } }
  async function remove(id) { await api.delete(`/cart/${id}`); load(); }
  const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  return <main className="page"><div className="page-heading"><div><span className="eyebrow">YOUR BAG</span><h1>Shopping cart</h1></div></div>
    {error && <p className="error">{error}</p>}
    {!items.length ? <div className="empty-panel"><h2>Your cart is empty</h2><p>Find something you like and add it here.</p><Link className="btn btn-primary" to="/products">Browse products</Link></div> :
    <div className="cart-layout"><section className="cart-list">{items.map(item => <article className="cart-item" key={item.id}>
      <img src={item.imageUrl || "https://placehold.co/200?text=Product"} alt={item.name} /><div className="cart-item-info"><h3>{item.name}</h3><p>Rs. {Number(item.price).toLocaleString("en-PK")}</p>
      <div className="quantity"><button onClick={() => update(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>−</button><span>{item.quantity}</span><button onClick={() => update(item.id, item.quantity + 1)}>+</button><button className="remove" onClick={() => remove(item.id)}>Remove</button></div></div>
      <strong>Rs. {(Number(item.price) * item.quantity).toLocaleString("en-PK")}</strong></article>)}</section>
      <aside className="summary"><h2>Order summary</h2><div><span>Subtotal</span><b>Rs. {total.toLocaleString("en-PK")}</b></div><div><span>Delivery</span><b>Free</b></div><hr/><div className="grand-total"><span>Total</span><b>Rs. {total.toLocaleString("en-PK")}</b></div><button className="btn btn-primary full" onClick={() => navigate("/checkout")}>Proceed to checkout</button></aside></div>}
  </main>;
}
