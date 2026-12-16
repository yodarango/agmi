import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Heart, Mail, Menu, Phone, Sparkles, Sun, X } from 'lucide-react';
import Team from './Team.jsx';
import './style.css';

function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const drawerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!open) {
      drawer.setAttribute('inert', '');
      return;
    }

    drawer.removeAttribute('inert');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
      } else if (event.key === 'Tab') {
        const focusable = drawer.querySelectorAll('a[href], button:not([disabled])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    function handleResize() {
      if (window.innerWidth > 900) setOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      if (window.innerWidth <= 900) toggleRef.current?.focus();
    };
  }, [open]);
  return (<><a className="skip-link" href="#main">Skip to content</a>
<div className="announcement"><span className="announcement-dot"></span> A place for hope, healing &amp; new beginnings <a href="/contact">We're here for you <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></div>
<header className="site-header"><div className="nav-wrap">
<a href="/" className="brand" aria-label="Amazing Grace Ministries home"><img className="brand-logo" src="/static/images/logo.jpg" alt="" width="64" height="64" /><span className="brand-name">amazing grace<small>MINISTRIES</small></span></a>
<nav className="desktop-nav" aria-label="Main navigation"><a href="/about">Our Story</a><a href="/team">Our Team</a><a href="/program">Women's Program</a><a href="/give">Get Involved</a><a href="/contact">Contact</a></nav>
<div className="nav-actions"><a className="nav-give" href="/give">Give <ArrowUpRight className="inline-icon" aria-hidden="true" /></a><a className="button button-dark nav-help" href="/contact">Find help <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></div>
<button ref={toggleRef} className="menu-toggle" type="button" aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}><Menu size={26} aria-hidden="true" /></button></div>
<div className={`drawer-layer${open ? ' is-open' : ''}`} aria-hidden={!open}>
  <div className="drawer-backdrop" onClick={() => setOpen(false)}></div>
  <div id="mobile-menu" className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation" ref={drawerRef}>
    <div className="drawer-header"><span>EXPLORE</span><button ref={closeRef} className="drawer-close" type="button" aria-label="Close navigation" onClick={() => setOpen(false)}><X size={22} aria-hidden="true" /></button></div>
    <nav className="drawer-nav" aria-label="Mobile navigation"><a href="/about">Our Story <ArrowUpRight className="inline-icon" aria-hidden="true" /></a><a href="/team">Our Team <ArrowUpRight className="inline-icon" aria-hidden="true" /></a><a href="/program">Women's Program <ArrowUpRight className="inline-icon" aria-hidden="true" /></a><a href="/give">Get Involved &amp; Give <ArrowUpRight className="inline-icon" aria-hidden="true" /></a><a href="/contact">Contact <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></nav>
    <a className="button button-dark drawer-help" href="/contact">Find help <ArrowUpRight className="inline-icon" aria-hidden="true" /></a>
    <p className="drawer-message">Faith, hope, and a place to begin again.</p>
  </div>
</div></header></>);
}

function Home() {
  return (<>
<section className="hero"><div className="hero-image" role="img" aria-label="Women gathered together at Amazing Grace Ministries"></div><div className="hero-shade"></div>
<div className="hero-content shell"><div className="eyebrow light"><span className="eyebrow-line"></span> FAITH. COMMUNITY. A FRESH START.</div><h1>There is more<br />to your <em>story.</em></h1><p>A place to find hope, experience God's love, and begin again. Wherever you are, you don't have to walk alone.</p><div className="hero-buttons"><a className="button button-light" href="/program">Explore our program <ArrowUpRight className="inline-icon" aria-hidden="true" /></a><a className="hero-link" href="/about"><span className="play-icon"><ArrowUpRight className="inline-icon" aria-hidden="true" /></span> Get to know us</a></div></div>
<div className="hero-bottom shell"><span>AMAZING GRACE MINISTRIES</span><span>SCROLL TO EXPLORE <ArrowDown className="inline-icon" aria-hidden="true" /></span></div></section>
<section className="welcome-section shell section-pad"><div className="welcome-label"><span className="eyebrow"><span className="eyebrow-line"></span> WELCOME TO AMAZING GRACE</span><Sun className="sun-icon" aria-hidden="true" /></div><div className="welcome-copy"><h2>Grace changes <em>everything.</em></h2><p className="lead">Everyone deserves a chance to begin again.</p><p>Amazing Grace Ministries is a faith-based discipleship ministry and recovery home for women who are ready for Jesus to change their lives. Here, you’ll find a community rooted in love, hope, and the belief that your past doesn’t define your future.</p><a href="/about" className="text-link">A little more about us <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></div></section>
<section className="pathways"><div className="shell pathways-inner"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"></span> YOUR NEXT CHAPTER</div><h2>There’s a place for <em>you here.</em></h2></div><p>Whether you're looking for a fresh start or a way to make a difference, your next step starts here.</p></div>
<div className="card-grid"><a className="path-card" href="/program"><div className="card-top"><span>01 / FIND HOPE</span><ArrowUpRight className="card-arrow" aria-hidden="true" /></div><Sun className="card-symbol" aria-hidden="true" /><h3>A new beginning</h3><p>Discover our 12-month, faith-based discipleship ministry for women.</p><span className="card-link">EXPLORE THE PROGRAM <ArrowUpRight className="inline-icon" aria-hidden="true" /></span></a>
<a className="path-card card-sage" href="/about"><div className="card-top"><span>02 / OUR HEART</span><ArrowUpRight className="card-arrow" aria-hidden="true" /></div><Heart className="card-symbol" aria-hidden="true" /><h3>Get to know us</h3><p>Learn about the heart and faith behind Amazing Grace Ministries.</p><span className="card-link">OUR STORY <ArrowUpRight className="inline-icon" aria-hidden="true" /></span></a>
<a className="path-card card-dark" href="/give"><div className="card-top"><span>03 / MAKE AN IMPACT</span><ArrowUpRight className="card-arrow" aria-hidden="true" /></div><Sparkles className="card-symbol" aria-hidden="true" /><h3>Give hope</h3><p>Come alongside this ministry and help make new beginnings possible.</p><span className="card-link">GET INVOLVED <ArrowUpRight className="inline-icon" aria-hidden="true" /></span></a></div></div></section>
<section className="story-section shell section-pad"><div className="story-photo"><img src="/static/images/community.jpg" alt="Women sharing a moment together at the ministry" loading="lazy" /><div className="photo-tag"><Sun className="tag-icon" aria-hidden="true" /> BETTER TOGETHER</div></div><div className="story-copy"><div className="eyebrow"><span className="eyebrow-line"></span> A COMMUNITY OF GRACE</div><h2>Healing happens<br /><em>in community.</em></h2><p>We believe a little love can go a long way. At Amazing Grace, women are met with compassion, surrounded by community, and encouraged to grow in their relationship with Jesus.</p><a href="/program" className="button button-dark">Discover our program <ArrowUpRight className="inline-icon" aria-hidden="true" /></a><div className="scripture">“He makes all things new.” <small>REVELATION 21:5</small></div></div></section>
<section className="team-home"><div className="shell team-home-inner"><div><div className="eyebrow"><span className="eyebrow-line"></span> THE HEART BEHIND THE MISSION</div><h2>Meet the people<br /><em>behind the grace.</em></h2><p>Each of us has a story of hope. We’d love for you to get to know ours.</p></div><a href="/team" className="button button-dark">Know the team <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></div></section>
</>);
}

function About() {
  return (<>
<section className="inner-hero shell"><div className="eyebrow"><span className="eyebrow-line"></span> OUR STORY</div><h1>Rooted in faith.<br /><em>Made for more.</em></h1><p>We believe in the life-changing love of Jesus and the beauty of a fresh start.</p></section><section className="story-section shell inner-story"><div className="story-photo"><img src="/static/images/community.jpg" alt="Women gathered at Amazing Grace Ministries" /><div className="photo-tag"><Sun className="tag-icon" aria-hidden="true" /> OUR COMMUNITY</div></div><div className="story-copy"><div className="eyebrow"><span className="eyebrow-line"></span> THE HEART BEHIND IT ALL</div><h2>A vision built on <em>grace.</em></h2><p>God gave Chris a vision for this ministry more than 20 years ago. Chris and Amber have experienced the power of God in their own lives and believe that same hope is available to others.</p><p>Today, Amazing Grace Ministries shares the gospel and offers a place for women to pursue a new life through faith, discipleship, and community.</p><a href="/contact" className="button button-dark">Connect with us <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></div></section>
</>);
}

function Program() {
  return (<>
<section className="inner-hero shell"><div className="eyebrow"><span className="eyebrow-line"></span> THE WOMEN'S PROGRAM</div><h1>Your next chapter<br /><em>starts here.</em></h1><p>Wherever your story has taken you, there is hope for what comes next.</p><a href="/contact" className="button button-dark">Talk with us <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></section><section className="program-section"><div className="shell program-grid"><div><div className="eyebrow"><span className="eyebrow-line"></span> A NEW WAY FORWARD</div><h2>A place to grow<br /><em>in grace.</em></h2></div><div><p className="lead">A 12-month, faith-based discipleship ministry for women.</p><p>Amazing Grace Ministries is a recovery home for women who are ready for Jesus to change their lives. Our heart is to share the gospel and walk alongside women as they pursue a new beginning.</p><p>Have questions about the program or how to get started? Reach out to our team. We would love to hear from you.</p><a href="/contact" className="text-link">Get in touch <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></div></div></section><section className="values shell section-pad"><div><span>01</span><h3>Faith</h3><p>Rooted in the hope and transforming love of Jesus.</p></div><div><span>02</span><h3>Community</h3><p>A reminder that you don't have to walk alone.</p></div><div><span>03</span><h3>New beginnings</h3><p>Space to take the next step toward a different future.</p></div></section>
</>);
}

function Give() {
  return (<>
<section className="inner-hero shell"><div className="eyebrow"><span className="eyebrow-line"></span> GET INVOLVED</div><h1>Give hope.<br /><em>Change a story.</em></h1><p>Your generosity helps support a ministry dedicated to sharing the love of Jesus and helping women find a new beginning.</p><a href="https://amazing-grace-ministries.com/give" className="button button-dark" target="_blank" rel="noopener noreferrer">Visit our giving page <ArrowUpRight className="inline-icon" aria-hidden="true" /></a><p className="small-note">Opens the ministry's existing giving page in a new tab.</p></section><section className="program-section"><div className="shell program-grid"><div><div className="eyebrow"><span className="eyebrow-line"></span> BE PART OF THE STORY</div><h2>Little acts.<br /><em>Lasting hope.</em></h2></div><div><p className="lead">There are so many ways to come alongside this work.</p><p>Whether you give, pray, or share our ministry with someone who needs encouragement, thank you for being part of a community that believes in new beginnings.</p><a href="/contact" className="text-link">Ask about getting involved <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></div></div></section>
</>);
}

function Contact() {
  return (<>
<section className="inner-hero shell"><div className="eyebrow"><span className="eyebrow-line"></span> GET IN TOUCH</div><h1>You don't have to<br /><em>do this alone.</em></h1><p>Whether you're looking for help, have a question, or want to get involved, we'd love to hear from you.</p></section><section className="contact-section shell"><div className="contact-card"><Phone className="contact-icon" aria-hidden="true" /><div className="eyebrow">GIVE US A CALL</div><h2>Let's talk.</h2><p>Reach out to learn more about the ministry and the women's program.</p><a className="text-link" href="tel:+13048600148">(304) 860-0148 <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></div><div className="contact-card sage-card"><Mail className="contact-icon" aria-hidden="true" /><div className="eyebrow">SEND US A NOTE</div><h2>Say hello.</h2><p>Have a question or want to connect? Send us an email.</p><a className="text-link email-link" href="mailto:333amazinggrace@gmail.com">333amazinggrace@gmail.com <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></div></section>
</>);
}

function Closing() { return (<>
<section className="closing"><div className="shell closing-inner"><div><div className="eyebrow light"><span className="eyebrow-line"></span> THERE IS HOPE AHEAD</div><h2>Every story can have<br /><em>a new beginning.</em></h2><p>Take the next step. We’re here to walk alongside you.</p></div><a href="/contact" className="button button-light">Get in touch <ArrowUpRight className="inline-icon" aria-hidden="true" /></a><Sun className="closing-star" aria-hidden="true" /></div></section>
</>); }

function Footer() { return (<>
<footer className="footer"><div className="shell"><div className="footer-main"><div><a href="/" className="brand footer-brand"><img className="brand-logo" src="/static/images/logo.jpg" alt="" width="64" height="64" /><span className="brand-name">amazing grace<small>MINISTRIES</small></span></a><p>Faith, hope, and a place to begin again.</p></div><div><div className="footer-label">EXPLORE</div><a href="/about">Our Story</a><a href="/team">Our Team</a><a href="/program">Women's Program</a><a href="/give">Get Involved</a></div><div><div className="footer-label">CONNECT</div><a href="/contact">Contact Us</a><a href="tel:+13048600148">(304) 860-0148</a><a href="mailto:333amazinggrace@gmail.com">333amazinggrace@gmail.com</a></div><div className="footer-note">A LITTLE LOVE<br /><em>goes a long way.</em></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AMAZING GRACE MINISTRIES</span><span>MADE WITH FAITH &amp; A WHOLE LOT OF GRACE <Sun className="inline-icon" aria-hidden="true" /></span></div></div></footer>
</>); }

const pages = {
  '/': [Home, 'A new beginning starts with grace'],
  '/about': [About, 'Our story'],
  '/team': [Team, 'Know the team'],
  '/program': [Program, "The women's program"],
  '/give': [Give, 'Be part of a new beginning'],
  '/contact': [Contact, "We're here for you"],
};

function NotFound() {
  return <section className="inner-hero shell"><h1>Page not found.</h1><p>We couldn't find the page you're looking for.</p><a className="button button-dark" href="/">Back to home <ArrowUpRight className="inline-icon" aria-hidden="true" /></a></section>;
}

function App() {
  const [Page, title] = pages[window.location.pathname] || [NotFound, 'Page not found'];
  useEffect(() => { document.title = `${title} | Amazing Grace Ministries`; }, [title]);
  return <><Header /><main id="main"><Page /><Closing /></main><Footer /></>;
}

createRoot(document.getElementById('root')).render(<App />);
