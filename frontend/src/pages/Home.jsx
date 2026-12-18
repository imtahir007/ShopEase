import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const categories = [
  { name: "Technology", icon: "⌘", description: "Smart gadgets & accessories", color: "#e7edff" },
  { name: "Fashion", icon: "✦", description: "Everyday style essentials", color: "#fce9ed" },
  { name: "Home & Living", icon: "⌂", description: "Make your space better", color: "#e2f7f1" },
  { name: "Accessories", icon: "◇", description: "Small details, big difference", color: "#fff0df" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate("/products", {
        state: { initialSearch: search.trim() },
      });
    } else {
      navigate("/products");
    }
  };

  const exploreCategory = (category) => {
    navigate("/products", {
      state: { initialCategory: category },
    });
  };

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            SHOP SMARTER. LIVE BETTER.
          </span>

          <h1>
            Your world.<br />
            Your <em>next find.</em>
          </h1>

          <p>
            Discover products that match your lifestyle.
            From everyday technology to personal essentials,
            find everything worth adding to your collection.
          </p>

          <form className="home-search" onSubmit={handleSearch}>
            <span>⌕</span>
            <input
              type="search"
              placeholder="What are you looking for?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search products"
            />
            <button type="submit">Search ↗</button>
          </form>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/products">
              Explore products <span>↗</span>
            </Link>
            <span className="hero-note">One destination. Endless discoveries.</span>
          </div>

          <div className="hero-proof">
            <span>✦</span> Discover something new every day
          </div>
        </div>

        <div className="hero-art" aria-label="ShopEase shopping collection">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />

          <div className="art-card art-card-back">
            <span>YOUR NEXT<br />FAVOURITE</span>
            <b>COLLECTION / 01</b>
          </div>

          <div className="art-card art-card-front">
            <span className="art-spark">✳</span>
            <strong>
              Explore<br />
              more.<br />
              <em>Discover.</em>
            </strong>
            <small>THE SHOEASE EXPERIENCE</small>
          </div>

          <div className="art-sticker">
            DISCOVER<br />
            <b>WHAT'S NEW</b>
          </div>
        </div>
      </section>

      {/* SHOPPING BENEFITS */}
      <section className="value-strip">
        <div>
          <span className="value-icon">01</span>
          <p>
            <b>Easy discovery</b>
            <small>Find products quickly</small>
          </p>
        </div>

        <div>
          <span className="value-icon">02</span>
          <p>
            <b>Smart shopping</b>
            <small>Search and compare products</small>
          </p>
        </div>

        <div>
          <span className="value-icon">03</span>
          <p>
            <b>Order management</b>
            <small>Keep track of your purchases</small>
          </p>
        </div>
      </section>

      {/* CATEGORY DISCOVERY */}
      <section className="home-categories">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE YOUR INTERESTS</span>
            <h2>Shop by <em>category.</em></h2>
            <p>Find what you need without searching everywhere.</p>
          </div>

          <Link to="/products" className="text-link">
            View all products ↗
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <button
              type="button"
              className="category-card"
              key={category.name}
              onClick={() => exploreCategory(category.name)}
              style={{ "--category-bg": category.color }}
            >
              <span className="category-icon">{category.icon}</span>
              <span className="category-title">{category.name}</span>
              <span className="category-description">
                {category.description}
              </span>
              <span className="category-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      {/* DISCOVERY BANNER */}
      <section className="home-feature">
        <div>
          <span className="eyebrow">THE SHOPPING EXPERIENCE</span>
          <h2>
            Less searching.<br />
            <em>More discovering.</em>
          </h2>
          <p>
            Explore the collection, find your favourites
            and enjoy a convenient shopping experience.
          </p>
        </div>

        <Link className="btn btn-dark" to="/products">
          Start exploring <span>↗</span>
        </Link>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="home-bottom">
        <div>
          <span className="eyebrow">READY WHEN YOU ARE</span>
          <h2>Your next great find is waiting.</h2>
        </div>

        <Link to="/products" className="btn btn-primary">
          Browse collection ↗
        </Link>
      </section>

    </main>
  );
}