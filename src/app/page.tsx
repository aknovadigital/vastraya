"use client";

const collections = [
  { name: "Silk Sarees", detail: "Heritage weaves & festive classics", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85" },
  { name: "Printed Sarees", detail: "Everyday elegance, reimagined", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85" },
  { name: "Dress Materials", detail: "A canvas for your creativity", image: "https://images.unsplash.com/photo-1609748340490-7c4a5a5c2c1a?auto=format&fit=crop&w=900&q=85" },
];

const products = [
  { name: "Royal Banarasi Edit", code: "VST-1024", type: "Woven silk saree", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85", tag: "BESTSELLER" },
  { name: "Gulab Garden Print", code: "VST-2081", type: "Printed georgette saree", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=85", tag: "NEW ARRIVAL" },
  { name: "Noor Festive Collection", code: "VST-3140", type: "Embroidered occasion wear", image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=85", tag: "CURATED PICK" },
  { name: "Meher Soft Elegance", code: "VST-4216", type: "Lightweight daily wear", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85", tag: "POPULAR" },
];

export default function Home() {
  return (
    <main>
      <div className="announcement">A new season of Indian craftsmanship has arrived <span>✦</span> Wholesale enquiries welcome</div>
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Vastraya home">VASTRAYA<span>.</span><small>TEXTILES · SURAT</small></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#collections">Collections</a><a href="#bestsellers">Bestsellers</a><a href="#about">Our Story</a><a href="#wholesale">Wholesale</a>
        </nav>
        <div className="header-actions"><a className="search-link" href="#collections">Explore</a><a className="header-cta" href="#wholesale">Enquire Now <span>↗</span></a></div>
      </header>

      <section className="hero">
        <div className="hero-image" role="img" aria-label="Elegant Indian textile and saree editorial" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">THE ART OF INDIAN TEXTILES</p>
          <h1>Woven with<br /><em>meaning.</em></h1>
          <p className="hero-copy">Discover thoughtfully curated sarees and fabrics, where timeless Indian craft meets a fresh point of view.</p>
          <div className="hero-buttons"><a className="button button-light" href="#collections">Explore collections <span>↗</span></a><a className="text-button" href="#wholesale">Wholesale partnerships <span>→</span></a></div>
        </div>
        <div className="hero-note"><span>01 / 03</span><i /> A celebration of craft, colour & culture</div>
      </section>

      <section className="trust-strip">
        <div><strong>Curated collections</strong><span>Thoughtfully selected designs</span></div>
        <div><strong>Wholesale ready</strong><span>Support for growing businesses</span></div>
        <div><strong>Surat, India</strong><span>At the heart of textiles</span></div>
      </section>

      <section className="section collections-section" id="collections">
        <div className="section-heading"><div><p className="eyebrow">FIND YOUR FAVOURITE</p><h2>Explore our <em>collections</em></h2></div><a className="underlined-link" href="#bestsellers">View all collections ↗</a></div>
        <div className="collection-grid">
          {collections.map((item, index) => <a className="collection-card" href="#bestsellers" key={item.name}><div className="collection-image"><img src={item.image} alt={item.name} loading="lazy" /><span>0{index + 1}</span></div><div className="collection-meta"><div><h3>{item.name}</h3><p>{item.detail}</p></div><b>↗</b></div></a>)}
        </div>
      </section>

      <section className="feature-band" id="about">
        <div className="feature-photo" />
        <div className="feature-copy"><p className="eyebrow">ROOTED IN SURAT · MADE FOR EVERYWHERE</p><h2>Textiles that tell<br />a story of <em>their own.</em></h2><p>From the first thread to the final drape, we believe every textile carries a story. VASTRAYA brings together expressive colour, considered details and the enduring beauty of Indian design.</p><a className="underlined-link" href="#wholesale">Discover VASTRAYA ↗</a></div>
      </section>

      <section className="section products-section" id="bestsellers">
        <div className="section-heading"><div><p className="eyebrow">A FEW FAVOURITES</p><h2>Pieces worth <em>discovering</em></h2></div><a className="underlined-link" href="#wholesale">Request catalogue ↗</a></div>
        <div className="product-grid">
          {products.map((item) => <article className="product-card" key={item.code}><div className="product-image"><img src={item.image} alt={item.name} loading="lazy" /><span>{item.tag}</span><a href="#wholesale" aria-label={"Enquire about " + item.name}>↗</a></div><div className="product-meta"><div><h3>{item.name}</h3><p>{item.type}</p></div><small>{item.code}</small></div></article>)}
        </div>
        <p className="catalogue-note">Looking for something specific? <a href="#wholesale">Tell us what you need →</a></p>
      </section>

      <section className="wholesale-section" id="wholesale">
        <div className="wholesale-inner"><p className="eyebrow light">FOR BOUTIQUES, RETAILERS & RESELLERS</p><h2>Good things are<br />better <em>together.</em></h2><p>Build your next collection with VASTRAYA. Connect with our team for catalogue access, bulk selections and wholesale enquiries.</p><a className="button button-light" href="https://wa.me/919876543210?text=Hello%20VASTRAYA%2C%20I%27m%20interested%20in%20your%20wholesale%20catalogue." target="_blank" rel="noreferrer">Start a wholesale enquiry ↗</a><small>* Demo contact number — replace before launch.</small></div>
      </section>

      <footer className="site-footer"><a className="wordmark footer-mark" href="#">VASTRAYA<span>.</span><small>TEXTILES · SURAT</small></a><p>Celebrating the many expressions of Indian textiles.</p><div><a href="#collections">Collections</a><a href="#about">Our story</a><a href="#wholesale">Contact</a></div><small className="copyright">© 2026 VASTRAYA. Demo website by AKNOVA Digital.</small></footer>
    </main>
  );
}
