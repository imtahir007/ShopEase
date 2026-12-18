import { useEffect, useState } from "react";
import api from "../api";
export default function Orders() {
  const [orders, setOrders] = useState([]); const [error, setError] = useState("");
  useEffect(() => { api.get("/orders/my").then(r => setOrders(r.data)).catch(() => setError("Could not load order history.")); }, []);
  return <main className="page"><div className="page-heading"><div><span className="eyebrow">YOUR PURCHASES</span><h1>Order history</h1></div></div>
    {error && <p className="error">{error}</p>}{!orders.length ? <div className="empty-panel"><h2>No orders yet</h2><p>Your confirmed orders will appear here.</p></div> :
    <div className="orders-list">{orders.map(o => <article className="order-card" key={o.id}><div className="order-head"><div><span className="category">ORDER #{o.id}</span><h3>{new Date(o.createdAt).toLocaleString()}</h3></div><b className="status">{o.status}</b></div>
      {o.items.map((i, index) => <div className="checkout-line" key={index}><span>{i.name} × {i.quantity}</span><b>Rs. {(Number(i.unitPrice) * i.quantity).toLocaleString("en-PK")}</b></div>)}<hr/><div className="checkout-line"><b>Total</b><b>Rs. {Number(o.total).toLocaleString("en-PK")}</b></div></article>)}</div>}
  </main>;
}
