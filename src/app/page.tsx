"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";

const rooms = [
  { id: "01", name: "THE SILK ROOM", title: ["A little drama.", "A lasting impression."], note: "Fluid silk, luminous surfaces and occasion-worthy colour.", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=90" },
  { id: "02", name: "THE PRINT ROOM", title: ["Colour with", "a point of view."], note: "Expressive motifs, unexpected pairings and everyday statements.", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1600&q=90" },
  { id: "03", name: "THE OCCASION ROOM", title: ["For the moments", "that stay."], note: "Intricate details and heirloom moods, made for celebration.", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1600&q=90" },
];
const pieces = [
  { id: "V/001", name: "Gulnaar", detail: "Woven silk · Rose", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=90" },
  { id: "V/014", name: "Mehr", detail: "Printed textile · Garden", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=90" },
  { id: "V/028", name: "Noor", detail: "Occasion wear · Embellished", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=90" },
];

export default function Home() {
  const [room, setRoom] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const active = rooms[room];
  function moveScene(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({ x: ((event.clientY - rect.top) / rect.height - 0.5) * -9, y: ((event.clientX - rect.left) / rect.width - 0.5) * 12 });
  }
  const sceneStyle = { "--tilt-x": tilt.x + "deg", "--tilt-y": tilt.y + "deg" } as CSSProperties;

  return (
    <main className="atelier">
      <header className="atelier-header">
        <a className="wordmark" href="#">V<span>A</span>STRAYA<small>TEXTILE CULTURE / SURAT</small></a>
        <button className="nav-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen ? "CLOSE −" : "INDEX +"}</button>
        <nav className={menuOpen ? "atelier-nav is-open" : "atelier-nav"}>
          <a href="#rooms" onClick={() => setMenuOpen(false)}>THE ROOMS</a><a href="#archive" onClick={() => setMenuOpen(false)}>THE ARCHIVE</a><a href="#trade" onClick={() => setMenuOpen(false)}>TRADE / WHOLESALE</a>
        </nav>
        <a className="header-contact" href="#trade">LET'S TALK <span>↗</span></a>
      </header>

      <section className="loom-hero" onPointerMove={moveScene} onPointerLeave={() => setTilt({ x: 0, y: 0 })}>
        <div className="hero-grid-lines" />
        <div className="hero-index"><span>INDEPENDENT TEXTILE HOUSE</span><span>21°10' N / 72°50' E</span></div>
        <div className="hero-heading">
          <p className="eyebrow"><i /> A NEW LANGUAGE OF INDIAN TEXTILES</p>
          <h1>THREADS<br />OF <em>IDENTITY.</em></h1>
          <p className="hero-deck">A textile world shaped in Surat.<br />Made to be explored, touched and remembered.</p>
          <a className="outline-link" href="#rooms">STEP INSIDE <span>↓</span></a>
        </div>
        <div className="loom-art" style={sceneStyle} aria-label="Abstract three-dimensional textile sculpture">
          <div className="loom-shadow" /><div className="loom-ring ring-a" /><div className="loom-ring ring-b" />
          <div className="cloth-fold fold-one" /><div className="cloth-fold fold-two" /><div className="cloth-fold fold-three" />
          <div className="cloth-thread thread-one" /><div className="cloth-thread thread-two" />
          <div className="loom-caption"><span>FIG. 001</span><span>FORM STUDY / SILK</span></div>
        </div>
        <div className="hero-footer"><span>VASTRAYA / VOL. 01</span><span>SCROLL TO MOVE THROUGH OUR WORLD</span><span>EST. SURAT, INDIA</span></div>
        <div className="hero-vertical">FABRIC IS OUR FIRST LANGUAGE</div>
      </section>

      <section className="intro-strip"><span className="intro-number">01 / OUR POINT OF VIEW</span><p>We don't believe in ordinary fabric.<br /><em>We believe in what it can become.</em></p><span className="intro-aside">A CURATED UNIVERSE OF<br />INDIAN TEXTILE EXPRESSION.</span></section>

      <section className="rooms-section" id="rooms">
        <div className="rooms-top"><span>02 / ENTER THE COLLECTIONS</span><span>SELECT A ROOM TO EXPLORE</span></div>
        <div className="room-selector" role="tablist" aria-label="Textile collection rooms">
          {rooms.map((item, index) => <button key={item.id} className={room === index ? "room-tab selected" : "room-tab"} onClick={() => setRoom(index)} role="tab" aria-selected={room === index}><span>{item.id}</span>{item.name}<i>↗</i></button>)}
        </div>
        <div className="room-stage">
          <div className="room-image" style={{ backgroundImage: "url(" + active.image + ")" }} /><div className="room-veil" />
          <div className="room-copy" key={active.id}><span className="room-kicker">CURATED ENVIRONMENT / {active.id}</span><h2>{active.title.map(line => <span key={line}>{line}</span>)}</h2><p>{active.note}</p><a href="#archive" className="room-link">VIEW THE EDIT <span>↗</span></a></div>
          <div className="room-coordinate">SURAT / INDIA<br />TEXTILE STUDIES</div><div className="room-counter">{active.id}<span> / 03</span></div>
        </div>
      </section>

      <section className="archive-section" id="archive">
        <div className="archive-heading"><div><span className="eyebrow">03 / OBJECTS OF INTEREST</span><h2>The <em>archive.</em></h2></div><p>A changing selection from our textile universe. Product details, colours and availability are confirmed with our team.</p></div>
        <div className="archive-grid">
          {pieces.map((piece, index) => <article className={"archive-piece piece-" + (index + 1)} key={piece.id}><a className="piece-image" href="#trade"><img src={piece.image} alt={piece.name} loading="lazy" /><span className="piece-view">INSPECT OBJECT ↗</span><span className="piece-number">{piece.id}</span></a><div className="piece-meta"><div><span>{piece.detail}</span><h3>{piece.name}</h3></div><a href="#trade" aria-label={"Enquire about " + piece.name}>↗</a></div></article>)}
        </div>
        <div className="archive-note"><span>END OF CURRENT SELECTION</span><span>NEW PIECES ADDED REGULARLY ↗</span></div>
      </section>

      <section className="trade-section" id="trade">
        <div className="trade-left"><span className="eyebrow">04 / FOR THE CURIOUS & THE COMMERCIAL</span><h2>One textile house.<br /><em>Many possibilities.</em></h2><p>Shopping for yourself or sourcing for your business? Tell us what you have in mind. Our Surat team will help you find the right collection and next step.</p></div>
        <div className="trade-options">
          <a href="mailto:hello@vastraya.in?subject=VASTRAYA%20Collection%20Enquiry" className="trade-option"><span>01 / PERSONAL</span><strong>Discover for yourself</strong><small>Individual selections · Collection enquiries</small><i>↗</i></a>
          <a href="mailto:hello@vastraya.in?subject=VASTRAYA%20Wholesale%20Enquiry" className="trade-option"><span>02 / BUSINESS</span><strong>Source for your business</strong><small>Wholesale · Bulk orders · Retail partners</small><i>↗</i></a>
        </div>
      </section>
      <footer className="atelier-footer"><a className="footer-wordmark" href="#">VASTRAYA<span>®</span></a><span>TEXTILE CULTURE / SURAT, INDIA</span><span>AN AKNOVA DIGITAL CONCEPT</span><a href="#">BACK TO TOP ↑</a></footer>
    </main>
  );
}
