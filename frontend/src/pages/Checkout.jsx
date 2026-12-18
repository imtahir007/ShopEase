import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
export default function Checkout() {
  const [items, setItems] = useState([]); const [payment, setPayment] = useState("Cash on Delivery"); const [error, setError] = useState(""); const [done, setDone] = useState(null); const [busy, setBusy] = useState(false); const navigate = useNavigate();
  useEffect(() => { api.get("/cart").then(r => setItems(r.data)).catch(() => setError("Could not load cart.")); }, []);
  const total = items.reduce((s, x) => s + Number(x.price) * x.quantity, 0);
  async function placeOrder() {
    setBusy(true); setError("");
    try { const { data } = await api.post("/orders/checkout", { paymentMethod: payment }); setDone(data); setItems([]); }
    catch (e) { setError(e.response?.data?.message || "Checkout failed."); }
    finally { setBusy(false); }
  }
  if (done) return <main className="page"><div className="success-card"><div className="success-icon">✓</div><span className="eyebrow">ORDER CONFIRMED</span><h1>Thank you for your order!</h1><p>Your order number is <b>#{done.orderId}</b>.</p><h2>Total: Rs. {Number(done.total).toLocaleString("en-PK")}</h2><p>Payment: {done.paymentMethod} (demo)</p><button className="btn btn-primary" onClick={() => navigate("/orders")}>View my orders</button></div></main>;
  return <main className="page"><div className="page-heading"><div><span className="eyebrow">ALMOST THERE</span><h1>Checkout</h1><p>This is a mock checkout for academic demonstration. No real payment is taken.</p></div></div>
    {error && <p className="error">{error}</p>}{!items.length ? <div className="empty-panel"><h2>Your cart is empty</h2><button className="btn btn-primary" onClick={() => navigate("/products")}>Browse products</button></div> :
    <div className="checkout-card"><h2>Order details</h2>{items.map(i => <div className="checkout-line" key={i.id}><span>{i.name} × {i.quantity}</span><b>Rs. {(Number(i.price) * i.quantity).toLocaleString("en-PK")}</b></div>)}<hr/><div className="checkout-line grand-total"><span>Total</span><b>Rs. {total.toLocaleString("en-PK")}</b></div>
    <label className="payment-label">Payment method<select value={payment} onChange={e => setPayment(e.target.value)}><option>Cash on Delivery</option><option>Mock Card Payment</option></select></label>
    <button className="btn btn-primary full" disabled={busy} onClick={placeOrder}>{busy ? "Placing order..." : "Confirm order"}</button></div>}
  </main>;
}
