"use client";

import { useState } from "react";
import ThreadWorld from "./components/ThreadWorld";

export default function Home(){
  const [menuOpen,setMenuOpen]=useState(false);
  return <main className="thread-experience">
    <header className="thread-header">
      <a className="thread-wordmark" href="#" aria-label="Vastraya home">VASTRAYA<span>®</span><small>TEXTILE CULTURE / SURAT</small></a>
      <nav className={menuOpen?"thread-nav open":"thread-nav"}>
        <a href="#origin" onClick={()=>setMenuOpen(false)}>THE ORIGIN</a>
        <a href="#weave" onClick={()=>setMenuOpen(false)}>THE WEAVE</a>
        <a href="#collections" onClick={()=>setMenuOpen(false)}>COLLECTIONS</a>
      </nav>
      <button className="thread-menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?"CLOSE −":"INDEX +"}</button>
      <a className="thread-contact" href="mailto:hello@vastraya.in">CONTACT <span>↗</span></a>
    </header>

    <section className="thread-opening" id="origin">
      <div className="opening-coordinate">21°10' N / 72°50' E <span>—</span> SURAT, INDIA</div>
      <div className="opening-copy">
        <p className="opening-eyebrow"><i/> A TEXTILE HOUSE IN CONSTANT MOTION</p>
        <h1>BEYOND<br/>THE <em>THREAD.</em></h1>
        <p className="opening-description">Every textile begins somewhere.<br/>Ours begins with a single thread.</p>
        <a className="enter-link" href="#weave"><span className="enter-dot"/> ENTER THE VASTRAYA WORLD <b>↓</b></a>
      </div>
      <div className="thread-art-label"><span>01 / THE MATERIAL</span><span>LIVE WEAVE STUDY</span></div>
      <div className="thread-canvas-wrap"><ThreadWorld/></div>
      <div className="opening-foot"><span>VASTRAYA / VOL. 01</span><span>MOVE YOUR POINTER THROUGH THE FABRIC</span><span>AN EXPRESSION OF SURAT</span></div>
      <div className="opening-side">A NEW LANGUAGE OF INDIAN TEXTILES</div>
    </section>

    <section className="weave-intro" id="weave">
      <div className="weave-index">02 / THE IDEA</div>
      <div className="weave-statement">A THREAD IS A BEGINNING.<br/><em>A WEAVE IS A WORLD.</em></div>
      <p>We bring Indian textiles into a new dimension — where material, colour, pattern and craft become an experience to explore.</p>
      <a href="#collections">FOLLOW THE THREAD <span>↘</span></a>
    </section>

    <section className="next-chapter" id="collections">
      <div className="chapter-top"><span>03 / THE NEXT FORM</span><span>THE WORLD IS TAKING SHAPE</span></div>
      <div className="chapter-visual"><div className="chapter-ribbon ribbon-one"/><div className="chapter-ribbon ribbon-two"/><div className="chapter-ribbon ribbon-three"/><span className="chapter-stamp">FORM<br/>FOLLOWS<br/>THREAD.</span></div>
      <div className="chapter-bottom"><h2>First, the thread.<br/><em>Then, everything.</em></h2><p>THE COLLECTION WORLDS ARE THE NEXT CHAPTER.</p></div>
    </section>

    <footer className="thread-footer"><a className="thread-wordmark" href="#">VASTRAYA<span>®</span><small>TEXTILE CULTURE / SURAT</small></a><span>THE THREAD THAT BECOMES A WORLD</span><a href="mailto:hello@vastraya.in">START A CONVERSATION ↗</a><small>AN AKNOVA DIGITAL CONCEPT · 2026</small></footer>
  </main>;
}
