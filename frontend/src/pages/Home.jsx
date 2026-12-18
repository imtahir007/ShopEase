import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> THE EVERYDAY DISCOVERY STORE</span>
          <h1>Good things.<br /><em>Better finds.</em></h1>
          <p>Meet the little upgrades that make everyday life better. Explore useful picks across tech, style, accessories and home.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/products">Explore the collection <span aria-hidden="true">↗</span></Link>
            <span className="hero-note">Thoughtful finds, all in one place.</span>
          </div>
          <div className="hero-proof"><span>✦</span> A smoother way to shop online</div>
        </div>
        <div className="hero-art" aria-label="ShopEase featured collection artwork">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-card art-card-back"><span>DAILY<br />ESSENTIALS</span><b>01 / 03</b></div>
          <div className="art-card art-card-front"><span className="art-spark">✳</span><strong>Find<br />your<br /><em>favourite.</em></strong><small>THE GOOD FINDS EDITION</small></div>
          <div className="art-sticker">MADE FOR<br /><b>YOUR DAY</b></div>
        </div>
      </section>

      <section className="value-strip" aria-label="Shopping benefits">
        <div><span className="value-icon">01</span><p><b>Easy discovery</b><small>Browse across categories</small></p></div>
        <div><span className="value-icon">02</span><p><b>Simple checkout</b><small>A clear, quick order flow</small></p></div>
        <div><span className="value-icon">03</span><p><b>Your own account</b><small>Orders in one place</small></p></div>
      </section>

      <section className="home-feature">
        <div><span className="eyebrow">A BETTER WAY TO BROWSE</span><h2>Find your next<br /><em>everyday favourite.</em></h2><p>Search, filter and sort the collection to find exactly what you need.</p></div>
        <Link className="btn btn-dark" to="/products">Shop all products <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
