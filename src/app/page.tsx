"use client";

import { useState } from "react";

const collections = [
  { number: "01", name: "Silk & Zari", note: "A celebration of woven splendour", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1400&q=85", className: "collection-silk" },
  { number: "02", name: "Print & Pattern", note: "Colour, rhythm and expression", image: "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?auto=format&fit=crop&w=1200&q=85", className: "collection-print" },
  { number: "03", name: "The Occasion Edit", note: "Pieces made for moments", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?auto=format&fit=crop&w=1200&q=85", className: "collection-occasion" },
];

const craft = [
  { title: "The weave", text: "A rhythm of warp and weft, brought together by patient hands.", image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1000&q=85" },
  { title: "The detail", text: "Small gestures in thread that make a textile unmistakably its own.", image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1000&q=85" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="vastraya-home">
      <div className="announcement">A TEXTILE HOUSE FROM SURAT, INDIA <span>CRAFTED WITH A POINT OF VIEW</span></div>
      <header className="site-header">
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "CLOSE −" : "MENU +"}</button>
        <a className="brand-lockup" href="#" aria-label="Vastraya home"><span className="brand-name">VASTRAYA<span className="brand-mark">®</span></span><span className="brand-caption">THE INDIAN TEXTILE HOUSE</span></a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
          <a href="#collections" onClick={closeMenu}>Collections</a>
          <a href="#craft" onClick={closeMenu}>Our craft</a>
          <a href="#wholesale" onClick={closeMenu}>Wholesale</a>
          <a href="#story" onClick={closeMenu}>Our story</a>
        </nav>
        <div className="header-actions"><a href="mailto:hello@vastraya.in?subject=Vastraya%20enquiry">Enquire <span>↗</span></a><a className="bag-link" href="#collections">Bag <sup>0</sup></a></div>
      </header>

      <section className="hero">
        <div className="hero-image" role="img" aria-label="Editorial image of Indian textile and flowing fabric" />
        <div className="hero-shade" />
        <div className="hero-topline"><span>EST. IN THE TEXTILE HEART OF INDIA</span><span>21°10' N — 72°50' E</span></div>
        <div className="hero-content">
          <p className="eyebrow light-eyebrow"><span /> A STUDY IN TEXTURE, COLOUR & CRAFT</p>
          <h1>Woven in<br /><em>tradition.</em></h1>
          <p className="hero-subtitle">Designed for today.</p>
          <a className="light-link" href="#collections">DISCOVER THE COLLECTION <span>↘</span></a>
        </div>
        <div className="hero-bottom"><span>VASTRAYA — THE ART OF INDIAN TEXTILES</span><span>01 / 04</span></div>
        <div className="hero-side-note">A CONTEMPORARY TEXTILE HOUSE</div>
      </section>

      <section className="intro-band" id="story">
        <p className="section-kicker">A DIFFERENT WAY TO SEE TEXTILES <span>— 01</span></p>
        <div className="intro-copy"><h2>Not simply what<br />you wear. <em>What you feel.</em></h2><p>From the first touch of the fabric to the last detail in its weave, we believe textiles carry stories. VASTRAYA brings the richness of Indian textile culture into a fresh, contemporary perspective.</p></div>
        <span className="intro-ornament" aria-hidden="true">✳</span>
      </section>

      <section className="collections-section" id="collections">
        <div className="section-heading"><div><p className="section-kicker">CURATED WITH CHARACTER <span>— 02</span></p><h2>Explore the <em>worlds.</em></h2></div><p className="heading-note">Different materials.<br />Distinct expressions.</p></div>
        <div className="collection-grid">
          {collections.map((item) => <a className={`collection-card ${item.className}`} href="#wholesale" key={item.number}>
            <div className="collection-photo" style={{ backgroundImage: `url('${item.image}')` }} />
            <span className="collection-number">{item.number} / COLLECTION</span><span className="collection-arrow">↗</span>
            <div className="collection-info"><h3>{item.name}</h3><p>{item.note}</p></div>
          </a>)}
        </div>
      </section>

      <section className="craft-section" id="craft">
        <div className="craft-heading"><p className="section-kicker">BEHIND THE BEAUTY <span>— 03</span></p><h2>Look a little<br /><em>closer.</em></h2><p>Beauty lives in the details. In the movement of a thread, the character of a surface and the hands that bring an idea to life.</p></div>
        <div className="craft-gallery">{craft.map((item, i) => <article className={`craft-item craft-item-${i + 1}`} key={item.title}><div className="craft-photo" style={{ backgroundImage: `url('${item.image}')` }} /><div className="craft-caption"><h3>{item.title}</h3><p>{item.text}</p><span>0{i + 1}</span></div></article>)}</div>
      </section>

      <section className="wholesale-section" id="wholesale">
        <div className="wholesale-image" />
        <div className="wholesale-copy"><p className="section-kicker">FOR THE TRADE <span>— 04</span></p><h2>Good things<br />are better <em>in volume.</em></h2><p>Looking to source for your store, label or next collection? Connect with our textile team for bulk requirements, availability and tailored sourcing enquiries.</p><a className="dark-link" href="https://wa.me/?text=Hello%20Vastraya%2C%20I%20would%20like%20to%20enquire%20about%20wholesale%20textiles.">DISCUSS A WHOLESALE ORDER <span>↗</span></a></div>
      </section>

      <section className="closing-note"><p className="section-kicker">A NOTE FROM SURAT <span>— 05</span></p><h2>Rooted in craft.<br /><em>Open to the world.</em></h2><a href="mailto:hello@vastraya.in">LET'S BEGIN A CONVERSATION ↗</a></section>

      <footer className="site-footer"><div className="footer-main"><a className="footer-brand" href="#">VASTRAYA<span>®</span></a><p>The art of Indian textiles.<br />A contemporary textile house from Surat.</p><div className="footer-links"><a href="#collections">Collections</a><a href="#craft">Our craft</a><a href="#wholesale">Wholesale</a><a href="mailto:hello@vastraya.in">Contact</a></div><a className="back-top" href="#">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© 2026 VASTRAYA. ALL RIGHTS RESERVED.</span><span>AN AKNOVA DIGITAL CONCEPT</span><span>SURAT, INDIA</span></div></footer>
    </main>
  );
}
