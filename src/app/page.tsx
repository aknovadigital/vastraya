"use client";

import { useState } from "react";

const collections = [
  { number: "01", name: "The Silk Edit", detail: "Luminous weaves · Occasion", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=90" },
  { number: "02", name: "The Print Studio", detail: "Modern motifs · Everyday", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=90" },
  { number: "03", name: "The Heirloom Edit", detail: "Crafted details · Celebration", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1200&q=90" },
];

const products = [
  { name: "Gulnaar — The Rose Edit", code: "VS · 001", type: "Woven silk saree", price: "Enquire for price", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=90", label: "SIGNATURE" },
  { name: "Mehr — Garden in Bloom", code: "VS · 014", type: "Printed statement saree", price: "Enquire for price", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=90", label: "NEW SEASON" },
  { name: "Noor — Evening Heirloom", code: "VS · 028", type: "Embroidered occasion wear", price: "Enquire for price", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=90", label: "CURATED" },
  { name: "Aabha — Soft Poetry", code: "VS · 036", type: "Lightweight everyday drape", price: "Enquire for price", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=90", label: "FAVOURITE" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeAudience, setActiveAudience] = useState<"retail" | "wholesale">("retail");
  const [cartCount, setCartCount] = useState(0);

  return (
    <main className="immersive-site">
      <div className="topline"><span>AN EXPRESSION OF INDIAN TEXTILES</span><span className="topline-center">SURAT · INDIA</span><span>WHOLESALE ENQUIRIES OPEN</span></div>
      <header className="lux-header">
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "CLOSE" : "MENU"} <span>{menuOpen ? "−" : "+"}</span></button>
        <a className="lux-logo" href="#" aria-label="Vastraya home">VASTRAYA<span className="logo-dot">✳</span><small>THE TEXTILE ATELIER</small></a>
        <nav className={menuOpen ? "lux-nav nav-open" : "lux-nav"}>
          <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="#world" onClick={() => setMenuOpen(false)}>Our world</a>
          <a href="#edit" onClick={() => setMenuOpen(false)}>The edit</a>
          <a href="#connect" onClick={() => setMenuOpen(false)}>Connect</a>
        </nav>
        <div className="lux-actions"><a href="#edit" className="search-action">DISCOVER</a><a href="#cart" className="bag-action" aria-label="Shopping bag">BAG <span>{cartCount.toString().padStart(2, "0")}</span></a></div>
      </header>

      <section className="cinema-hero" aria-label="VASTRAYA cinematic textile introduction">
        <div className="hero-grain" />
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="fabric-stage">
          <div className="fabric-image fabric-back" />
          <div className="fabric-image fabric-front" />
          <div className="fabric-glow" />
        </div>
        <div className="hero-copy-block">
          <p className="micro-label"><span /> THE ART OF THE DRAPE <span /></p>
          <h1>Where fabric<br />becomes <em>feeling.</em></h1>
          <p className="hero-intro">A living expression of Indian textiles. Discover a world of colour, craft and contemporary heirlooms, thoughtfully brought together in Surat.</p>
          <div className="hero-actions">
            <a href="#collections" className="gold-button">ENTER THE COLLECTION <span>↗</span></a>
            <a href="#world" className="quiet-link">THE VASTRAYA STORY <span>↓</span></a>
          </div>
        </div>
        <div className="hero-side-note"><span>EST. IN SURAT</span><i /> <span>CRAFT · COLOUR · CULTURE</span></div>
        <div className="hero-bottom"><span>01 — 03</span><div className="hero-progress"><i /></div><span>SCROLL TO EXPLORE</span></div>
        <div className="hero-seal">V<br /><span>✳</span><br />S</div>
      </section>

      <section className="manifesto" id="world">
        <p className="micro-label dark-label">A DIFFERENT KIND OF TEXTILE HOUSE</p>
        <h2>Not simply worn.<br /><em>Remembered.</em></h2>
        <p>Every thread holds a detail. Every drape carries a mood. We bring together the many expressions of Indian textile craft for those who see beauty in the way things are made.</p>
        <span className="manifesto-mark">VASTRAYA — 01 / THE ATELIER</span>
      </section>

      <section className="collection-experience" id="collections">
        <div className="section-topline"><span>01 / EXPLORE THE WORLD</span><span>CURATED IN SURAT</span></div>
        <div className="section-title-row"><h2>Collections<br /><em>with character.</em></h2><p>Three expressions. Countless ways to make them your own. Explore our edits, curated for the moments that matter.</p></div>
        <div className="collection-immersive-grid">
          {collections.map((item) => <a className="immersive-card" href="#edit" key={item.number}>
            <div className="immersive-card-image"><img src={item.image} alt={item.name} loading="lazy" /><div className="card-image-shade" /><span className="collection-number">{item.number}</span><span className="card-explore">EXPLORE ↗</span></div>
            <div className="immersive-card-caption"><div><h3>{item.name}</h3><p>{item.detail}</p></div><span>↗</span></div>
          </a>)}
        </div>
      </section>

      <section className="interlude">
        <div className="interlude-image" />
        <div className="interlude-copy"><p className="micro-label">THE BEAUTY IS IN THE DETAIL</p><h2>Made to move.<br /><em>Made to matter.</em></h2><p>From a quiet everyday moment to a celebration that stays with you, discover textiles that feel as special as the stories they become part of.</p><a href="#edit" className="quiet-link">DISCOVER THE EDIT <span>↗</span></a></div>
        <span className="interlude-index">02 / THE ART OF DETAIL</span>
      </section>

      <section className="product-edit" id="edit">
        <div className="section-topline"><span>02 / THE VASTRAYA EDIT</span><span>SELECTED PIECES</span></div>
        <div className="section-title-row"><h2>Considered.<br /><em>Collected.</em></h2><p>Meet a few of our current favourites. Ask us about availability, variations and the complete collection.</p></div>
        <div className="product-immersive-grid">
          {products.map((item) => <article className="immersive-product" key={item.code}>
            <a href="#connect" className="product-visual"><img src={item.image} alt={item.name} loading="lazy" /><span className="product-label">{item.label}</span><span className="product-plus">↗</span></a>
            <div className="product-info"><div><p>{item.code}</p><h3>{item.name}</h3><span>{item.type}</span></div><button onClick={() => setCartCount((count) => count + 1)} aria-label={"Add " + item.name + " to enquiry bag"}>＋</button></div>
            <div className="product-price">{item.price}</div>
          </article>)}
        </div>
        <p className="edit-footnote">DEMO COLLECTION · PRODUCT DETAILS AND PRICING WILL BE CONNECTED TO THE LIVE CATALOGUE</p>
      </section>

      <section className="audience-section" id="connect">
        <div className="audience-backdrop" />
        <div className="audience-content">
          <p className="micro-label">TWO WAYS TO DISCOVER VASTRAYA</p>
          <h2>Find your way<br />into <em>our world.</em></h2>
          <div className="audience-switch" role="tablist" aria-label="Choose your shopping experience">
            <button className={activeAudience === "retail" ? "active" : ""} onClick={() => setActiveAudience("retail")} role="tab" aria-selected={activeAudience === "retail"}>FOR YOURSELF</button>
            <button className={activeAudience === "wholesale" ? "active" : ""} onClick={() => setActiveAudience("wholesale")} role="tab" aria-selected={activeAudience === "wholesale"}>FOR YOUR BUSINESS</button>
          </div>
          {activeAudience === "retail" ? <div className="audience-panel"><h3>Something beautiful, just for you.</h3><p>Explore individual pieces, discover the details and find a drape that feels like yours.</p><a className="gold-button" href="#edit">EXPLORE THE EDIT ↗</a></div> : <div className="audience-panel"><h3>Let's build something together.</h3><p>For boutiques, retailers and resellers. Request our catalogue, discuss bulk selections and connect with our Surat team.</p><a className="gold-button" href="mailto:hello@vastraya.in?subject=VASTRAYA%20Wholesale%20Enquiry">START A WHOLESALE ENQUIRY ↗</a></div>}
        </div>
        <span className="audience-note">03 / YOUR VASTRAYA JOURNEY</span>
      </section>

      <section className="closing-note">
        <span className="closing-star">✳</span><p>VASTRAYA · TEXTILES FROM SURAT</p><h2>The story<br />continues <em>with you.</em></h2><a href="#collections" className="quiet-link">BACK TO THE BEGINNING ↑</a>
      </section>

      <footer className="lux-footer">
        <a className="lux-logo footer-logo" href="#">VASTRAYA<span className="logo-dot">✳</span><small>THE TEXTILE ATELIER</small></a>
        <p>Celebrating the many expressions of Indian textiles.</p>
        <div className="footer-links"><a href="#collections">COLLECTIONS</a><a href="#world">OUR WORLD</a><a href="#connect">CONTACT</a></div>
        <span className="footer-copy">© 2026 VASTRAYA · A CONCEPT BY AKNOVA DIGITAL</span>
      </footer>
    </main>
  );
}
