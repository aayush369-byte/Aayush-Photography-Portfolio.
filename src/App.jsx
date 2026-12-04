import React, { useEffect, useState } from 'react';
import { Instagram, Facebook, ArrowUpRight, ChevronLeft, ChevronRight, X, Menu, Phone, Mail } from 'lucide-react';
import { categories, photos } from './data/photos';

const HERO_IMAGE = '/images/hero.jpg'; // Add your own wide hero photograph here.
const INSTAGRAM_URL = 'https://instagram.com/'; // Replace with your profile URL.
const FACEBOOK_URL = 'https://facebook.com/'; // Replace with your profile URL.
const EMAIL = 'aayushphotograph@gmail.com';
const MOBILE = '+61 435 981 915';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const visiblePhotos = photos.filter(photo => activeCategory === 'All' || photo.category === activeCategory);

  useEffect(() => {
    const closeOnEscape = event => {
      if (event.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const revealItems = document.querySelectorAll('[data-scroll-reveal]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });

    revealItems.forEach(item => {
      item.classList.add('scroll-reveal');
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, [activeCategory]);

  const openPhoto = photo => setSelectedPhoto(photo);
  const nextPhoto = () => {
    const index = visiblePhotos.findIndex(photo => photo.id === selectedPhoto.id);
    setSelectedPhoto(visiblePhotos[(index + 1) % visiblePhotos.length]);
  };
  const previousPhoto = () => {
    const index = visiblePhotos.findIndex(photo => photo.id === selectedPhoto.id);
    setSelectedPhoto(visiblePhotos[(index - 1 + visiblePhotos.length) % visiblePhotos.length]);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Aayush Photography home">AU<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#albums" onClick={() => setMenuOpen(false)}>Albums</a>
          <a href="#contact" onClick={() => { setMenuOpen(false); setContactOpen(true); }}>Contact</a>
          <div className="socials">
            <a href="#contact" onClick={() => { setMenuOpen(false); setContactOpen(true); }} aria-label="Show contact details"><Phone size={17} /></a>
            <a href="#contact" onClick={() => { setMenuOpen(false); setContactOpen(true); }} aria-label="Show email details"><Mail size={17} /></a>
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17} /></a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
          </div>
        </nav>
      </header>

      <section className="hero" id="home" style={{ '--hero-image': `url("${HERO_IMAGE}")` }}>
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">PHOTOGRAPHER · SYDNEY, AUSTRALIA</p>
          <h1>Aayush</h1>
          <p className="hero-subtitle">P H O T O G R A P H Y</p>
          <p className="hero-description">Stories, moments and the beauty in between.</p>
          <a className="text-link hero-link" href="#portfolio">Explore my work <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-bottom"><span>PORTFOLIO — 2026</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <div className="portfolio-page">
        <section className="intro section-wrap">
          <p className="eyebrow" data-scroll-reveal style={{ '--reveal-delay': '80ms' }}>A VIEW THROUGH MY LENS</p>
          <h2 data-scroll-reveal style={{ '--reveal-delay': '180ms' }}>Photography is the art<br />of <em>noticing.</em></h2>
          <p className="intro-text" data-scroll-reveal style={{ '--reveal-delay': '280ms' }}>A collection of people, places and fleeting moments — captured with intention and kept close forever.</p>
        </section>

        <section className="portfolio section-wrap" id="portfolio">
        <div className="section-heading" data-scroll-reveal>
          <div><p className="eyebrow">SELECTED WORK</p><h2>The Portfolio</h2></div>
          <span className="section-number">01 / 04</span>
        </div>
        <div className="filters" aria-label="Filter photographs" data-scroll-reveal>
          {categories.map(category => (
            <button key={category} className={activeCategory === category ? 'filter active' : 'filter'} onClick={() => setActiveCategory(category)}>{category}</button>
          ))}
        </div>
        <div className="photo-grid">
          {visiblePhotos.map((photo, index) => (
            <button className={`photo-card photo-card-${index % 3}`} key={photo.id} data-scroll-reveal style={{ '--reveal-delay': `${(index % 6) * 70}ms` }} onClick={() => openPhoto(photo)} aria-label={`Open ${photo.title}`}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="photo-overlay"><span>{photo.category}</span><strong>{photo.title}</strong><ArrowUpRight size={19} /></span>
            </button>
          ))}
        </div>
        <p className="grid-note" data-scroll-reveal>A few frames from the stories I’ve had the privilege to witness.</p>
        </section>
      </div>

      <div className="about-page">
      <section className="about section-wrap" id="about">
        <div className="about-image"><img src="/images/about-portrait.jpeg" alt="Aayush behind the camera" loading="lazy" /><span className="image-caption">BEHIND THE LENS — AAYUSH</span></div>
        <div className="about-copy">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>Curious by nature.<br /><em>Photographer</em> by heart.</h2>
          <p>Hello, I'm Aayush — an emerging photographer and Bachelor of Information Technology student based in Sydney, Australia.</p>
          <p>My photography journey began with a simple curiosity about the world around me. Over time, I developed an interest in capturing portraits, events, landscapes, wildlife and the everyday moments that often go unnoticed.</p>
          <p>I believe photography is more than taking a picture. It is about observing light, understanding emotions and preserving a moment that may never happen again.</p>
          <p>Alongside my creative interests, I am passionate about technology and innovation. I enjoy exploring how creativity and technology can work together to create meaningful visual experiences.</p>
          <p>Through my lens, I aim to capture stories that feel natural, timeless and genuine.</p>
          <blockquote>“Every photograph has a story.<br />I want to capture yours.”</blockquote>
        </div>
      </section>
      </div>

      <section className="albums section-wrap" id="albums">
        <div className="section-heading">
          <div><p className="eyebrow">EXPLORE BY STORY</p><h2>Albums</h2></div>
          <span className="section-number">03 / 04</span>
        </div>
        <div className="album-list">
          {[
            ['01', 'Portraits', 'People, personality & quiet expressions', 'Portraits'],
            ['02', 'Events', 'The feeling of a day worth remembering', 'Events'],
            ['03', 'Landscapes', 'A little perspective from the outdoors', 'Landscapes'],
            ['04', 'Wildlife', 'The natural world, in its own rhythm', 'Wildlife'],
            ['05', 'Everyday Stories', 'Small moments that make a life', 'Lifestyle'],
          ].map(([number, title, description, category]) => (
            <button className="album-row" key={number} onClick={() => { setActiveCategory(category); document.querySelector('#portfolio').scrollIntoView({ behavior: 'smooth' }); }}>
              <span className="album-number">{number}</span><span className="album-title">{title}</span><span className="album-description">{description}</span><ArrowUpRight size={20} />
            </button>
          ))}
        </div>
      </section>

      <section className="contact section-wrap" id="contact">
        <p className="eyebrow">HAVE A STORY TO TELL?</p>
        <h2>Let’s make something<br /><em>meaningful.</em></h2>
        <p>Portraits, events, creative collaborations or simply a conversation about photography.</p>
        <button className="contact-button" type="button" aria-expanded={contactOpen} aria-controls="contact-details" onClick={() => setContactOpen(!contactOpen)}>
          {contactOpen ? 'Close contact details' : 'Get in touch'} <ArrowUpRight size={17} />
        </button>
        {contactOpen && (
          <div className="contact-details" id="contact-details">
            <a href="tel:+61435981915">Mobile: {MOBILE}</a>
            <a href={`mailto:${EMAIL}`}>Email: {EMAIL}</a>
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer"><Facebook size={16} /> Facebook</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={16} /> Instagram</a>
          </div>
        )}
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">AU<span>.</span></a>
        <span>© {new Date().getFullYear()} Aayush Photography. Made with intention.</span>
        <a href="#home">Back to top ↑</a>
      </footer>

      {selectedPhoto && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" onClick={() => setSelectedPhoto(null)}>
          <button className="lightbox-close" onClick={() => setSelectedPhoto(null)} aria-label="Close"><X /></button>
          <button className="lightbox-arrow left" onClick={event => { event.stopPropagation(); previousPhoto(); }} aria-label="Previous photograph"><ChevronLeft /></button>
          <img src={selectedPhoto.src} alt={selectedPhoto.alt} onClick={event => event.stopPropagation()} />
          <div className="lightbox-caption"><span>{selectedPhoto.category}</span><strong>{selectedPhoto.title}</strong></div>
          <button className="lightbox-arrow right" onClick={event => { event.stopPropagation(); nextPhoto(); }} aria-label="Next photograph"><ChevronRight /></button>
        </div>
      )}
    </main>
  );
}
