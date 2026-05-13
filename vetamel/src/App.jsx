import { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import logoImage from './assets/novamel.png';
import productImage from './assets/product.png';

const products = [
  {
    name: 'Atlas Wild Honey',
    desc: 'Pure unfiltered honey harvested from wildflower meadows of the Middle Atlas. Rich in antioxidants, deep amber hue.',
    price: 129,
    emoji: '🍯',
    badge: 'Best Seller',
    badgeGold: true,
    bg: 'linear-gradient(145deg,#E8D08A,#C8A040,#906020)',
  },
  {
    name: 'Honey & Nut Fusion',
    desc: 'Golden honey infused with walnuts, almonds, and pistachios. A luxurious blend of energy and taste, Moroccan-style.',
    price: 185,
    emoji: '🥜',
    badge: 'Premium',
    bg: 'linear-gradient(145deg,#D0B080,#A07040,#704020)',
  },
  {
    name: 'Thyme Blossom Honey',
    desc: 'Single-origin thyme honey from the Rif mountains. Herbaceous, floral, with powerful natural healing properties.',
    price: 155,
    emoji: '🌿',
    badge: 'New',
    bg: 'linear-gradient(145deg,#B8D490,#6A9E50,#3A6A20)',
  },
  {
    name: 'Dried Fruit & Honey Box',
    desc: 'A curated selection of sun-dried apricots, figs, and dates layered with our signature raw honey. Gift-ready packaging.',
    price: 240,
    emoji: '🍑',
    badge: 'Limited',
    badgeGold: true,
    bg: 'linear-gradient(145deg,#F0C880,#D08030,#905020)',
  },
  {
    name: 'Rose & Honey Blend',
    desc: 'Delicate Damask rose petals stirred into light mountain honey. A sensory experience rooted in Moroccan tradition.',
    price: 165,
    emoji: '🌸',
    badge: 'Organic',
    bg: 'linear-gradient(145deg,#E0C0A0,#B08060,#805040)',
  },
  {
    name: 'NOVAMEL Discovery Set',
    desc: "Three mini jars: Wild Atlas, Nut Fusion, and Thyme Blossom. The perfect introduction to Morocco's finest honeys.",
    price: 290,
    emoji: '🎁',
    badge: 'Gift Set',
    badgeGold: true,
    bg: 'linear-gradient(145deg,#C0D8B0,#70A060,#405830)',
  },
];

const faqs = [
  {
    q: 'Where does your honey come from?',
    a: "All NOVAMEL honey is sourced directly from small-scale beekeepers in Morocco's Atlas Mountains and the Rif region.",
  },
  {
    q: 'Is your honey truly raw and unprocessed?',
    a: 'Yes. Our honey is never heated above 40C, ensuring natural enzymes, pollens, and antioxidants remain intact.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes. We ship across Morocco and internationally to France, Spain, UAE, Canada, and more.',
  },
  {
    q: 'What is the shelf life of your products?',
    a: 'Pure honey has an indefinite shelf life when stored correctly. Blends are best within 24 months.',
  },
  {
    q: 'Can I order in bulk or for corporate gifts?',
    a: 'Yes. We offer customized bulk orders and branded corporate gift sets for events and businesses.',
  },
];

const testimonials = [
  'I have tried many Moroccan honeys, but NOVAMEL Atlas Wild is in a different league.',
  'The Honey and Nut Fusion is my morning ritual now. My family is obsessed too.',
  'I ordered the Discovery Set as a gift and she was blown away.',
  'As a nutritionist, I recommend NOVAMEL for purity and nutrient density.',
];

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [quantities, setQuantities] = useState(() => products.map(() => 1));
  const [notif, setNotif] = useState('');
  const [openFaq, setOpenFaq] = useState(-1);
  const [scrolled, setScrolled] = useState(false);
  const [heroImageVisible, setHeroImageVisible] = useState(true);

  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const notifTimerRef = useRef(null);

  useEffect(() => {
    document.title = 'NOVAMEL - Pure Moroccan Honey';
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      return undefined;
    }

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return undefined;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let rafId = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      rafId = window.requestAnimationFrame(animateRing);
    };

    const onOverInteractive = () => {
      cursor.style.width = '16px';
      cursor.style.height = '16px';
      ring.style.width = '52px';
      ring.style.height = '52px';
      ring.style.opacity = '0.3';
    };

    const onOutInteractive = () => {
      cursor.style.width = '10px';
      cursor.style.height = '10px';
      ring.style.width = '36px';
      ring.style.height = '36px';
      ring.style.opacity = '0.5';
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('a, button, .product-card, .gallery-item, .benefit-card')) onOverInteractive();
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('a, button, .product-card, .gallery-item, .benefit-card')) onOutInteractive();
    });

    animateRing();

    return () => {
      document.removeEventListener('mousemove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const showNotif = (text) => {
    setNotif(text);
    if (notifTimerRef.current) clearTimeout(notifTimerRef.current);
    notifTimerRef.current = setTimeout(() => setNotif(''), 3200);
  };

  const changeQty = (index, delta) => {
    setQuantities((prev) => {
      const next = [...prev];
      next[index] = Math.max(1, next[index] + delta);
      return next;
    });
  };

  const addToCart = (name, qty) => {
    setCartCount((prev) => prev + qty);
    showNotif(`Added to cart: ${name} x${qty} 🍯`);
  };

  const marqueeItems = useMemo(
    () => [
      '100% Natural Honey',
      'Premium Dried Fruits',
      'Moroccan Origin',
      'No Additives',
      'Handcrafted Quality',
      'Atlas Mountain Harvest',
      'طاقة طبيعية',
      'عسل طبيعي أصيل',
    ],
    []
  );

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />

      <div className={`notif ${notif ? 'show' : ''}`}>
        <span className="notif-icon">🍯</span>
        <span>{notif || 'Added to cart!'}</span>
      </div>

      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <a href="#home" className="nav-logo">
          <img src={logoImage} alt="Novamel Logo" className="nav-logo-img" />
        </a>
        <ul className="nav-links">
          <li><a href="#products">Products</a></li>
          <li><a href="#story">Our Story</a></li>
          <li><a href="#benefits">Benefits</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
        <div className="nav-right">
          <button className="cart-btn" onClick={() => showNotif('Your cart is ready for checkout 🍯')} aria-label="Cart">
            🛒
            <span className="cart-count">{cartCount}</span>
          </button>
          <a href="#products" className="btn-primary">Order Now →</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-bg-circle hero-bg-circle-1" />
        <div className="hero-bg-circle hero-bg-circle-2" />
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-label reveal">Moroccan Heritage · طبيعة أصيلة</div>
            <h1 className="hero-title reveal reveal-delay-1">
              Pure Moroccan<br />Honey with a<br /><em>Modern Touch</em>
            </h1>
            <span className="hero-arabic reveal reveal-delay-2">طاقة طبيعية من قلب المغرب</span>
            <p className="hero-sub reveal reveal-delay-2">
              NOVAMEL blends Morocco&apos;s finest wild honey with hand-selected premium dried fruits and nuts - a timeless tradition elevated for the modern palate.
            </p>
            <div className="hero-ctas reveal reveal-delay-3">
              <a href="#products" className="btn-gold">Shop Now</a>
              <a href="#story" className="btn-outline">Explore Our Story</a>
            </div>
            <div className="hero-stats reveal reveal-delay-4">
              <div className="stat-item"><div className="stat-num">100%</div><div className="stat-label">Natural</div></div>
              <div className="stat-item"><div className="stat-num">12+</div><div className="stat-label">Premium blends</div></div>
              <div className="stat-item"><div className="stat-num">3k+</div><div className="stat-label">Happy customers</div></div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orb" />
            {heroImageVisible && (
              <img
                src={productImage}
                alt="Novamel Product"
                className="hero-logo-large"
                onError={() => setHeroImageVisible(false)}
              />
            )}
            {!heroImageVisible && <div id="hero-emoji-fallback">🍯</div>}

            <div className="hero-float-tag float-tag-1"><span className="tag-icon">🌿</span><div><div>Wild Harvest</div><div className="tag-sub">Atlas Mountains</div></div></div>
            <div className="hero-float-tag float-tag-2"><span className="tag-icon">⭐</span><div><div>4.9 / 5.0</div><div className="tag-sub">3,200+ reviews</div></div></div>
            <div className="hero-float-tag float-tag-3"><span className="tag-icon">🥜</span><div><div>Premium Nuts</div><div className="tag-sub">Hand-selected</div></div></div>
          </div>
        </div>

        <div className="scroll-hint">
          <div className="scroll-hint-line" />
          <span>Discover</span>
        </div>
      </section>

      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span className="marquee-item" key={`${item}-${idx}`}><span className="marquee-dot">✦</span>{item}</span>
          ))}
        </div>
      </div>

      <section id="products">
        <div className="container">
          <div className="section-label reveal">Our Collection</div>
          <div className="section-head">
            <h2 className="section-title reveal reveal-delay-1">Crafted with <em>Nature&apos;s Finest</em></h2>
            <p className="section-sub reveal reveal-delay-2 section-sub-inline">Each blend is a celebration of Morocco&apos;s rich natural bounty.</p>
          </div>

          <div className="products-grid">
            {products.map((product, index) => (
              <div className="product-card reveal" key={product.name}>
                <div className="product-img-wrap" style={{ background: product.bg }}>
                  <span className={`product-badge ${product.badgeGold ? 'gold' : ''}`}>{product.badge}</span>
                  {product.emoji}
                </div>
                <div className="product-body">
                  <div className="product-name">{product.name}</div>
                  <div className="product-desc">{product.desc}</div>
                  <div className="product-footer">
                    <div className="product-price">{product.price} <span>MAD</span></div>
                    <div className="product-controls">
                      <button className="qty-btn" onClick={() => changeQty(index, -1)} aria-label="Decrease quantity">-</button>
                      <span className="qty-val">{quantities[index]}</span>
                      <button className="qty-btn" onClick={() => changeQty(index, 1)} aria-label="Increase quantity">+</button>
                      <button className="add-cart-btn" onClick={() => addToCart(product.name, quantities[index])} title="Add to cart">+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="story" className="story-section">
        <div className="container story-inner">
          <div className="story-img-wrap reveal">
            <div className="story-main-img">🏔️</div>
            <div className="story-accent-box"><div className="story-accent-num">1963</div><div className="story-accent-label">Year of first harvest</div></div>
          </div>
          <div className="story-text">
            <div className="section-label reveal">Our Story</div>
            <h2 className="section-title reveal reveal-delay-1">Born from the<br /><em>Atlas Mountains</em></h2>
            <p className="story-body reveal reveal-delay-2">NOVAMEL was born from a family tradition rooted in the foothills of Morocco&apos;s Middle Atlas.</p>
            <div className="story-pull reveal reveal-delay-2">&quot;We don&apos;t just sell honey. We preserve a legacy, one jar at a time.&quot;</div>
            <p className="story-body reveal reveal-delay-3">Every NOVAMEL product is handcrafted in small batches - never mass-produced, never compromised.</p>
            <div className="story-chips reveal reveal-delay-4">
              <span className="story-chip">🌿 Moroccan Origin</span>
              <span className="story-chip">🤲 Handcrafted</span>
              <span className="story-chip">🌱 Organic Certified</span>
              <span className="story-chip">📦 Small Batch</span>
            </div>
          </div>
        </div>
      </section>

      <section id="benefits">
        <div className="container">
          <div className="benefits-header">
            <div className="section-label reveal benefits-label">Why Choose Novamel</div>
            <h2 className="section-title reveal reveal-delay-1 benefits-title">The NOVAMEL<br /><em>Difference</em></h2>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card reveal"><span className="benefit-icon">🌿</span><div className="benefit-title">100% Natural</div><div className="benefit-desc">Zero artificial additives, preservatives, or fillers.</div></div>
            <div className="benefit-card reveal reveal-delay-1"><span className="benefit-icon">⚡</span><div className="benefit-title">Energy Boosting</div><div className="benefit-desc">Natural sugars and protein-rich nuts for sustained energy.</div></div>
            <div className="benefit-card reveal reveal-delay-2"><span className="benefit-icon">🤲</span><div className="benefit-title">Handmade Quality</div><div className="benefit-desc">Small-batch production by skilled Moroccan artisans.</div></div>
            <div className="benefit-card reveal reveal-delay-3"><span className="benefit-icon">🛡️</span><div className="benefit-title">Rigorously Tested</div><div className="benefit-desc">Every batch is tested for purity and quality.</div></div>
          </div>
        </div>
      </section>

      <section className="testimonials-section" id="testimonials">
        <div className="container">
          <div className="section-label reveal">Customer Love</div>
          <h2 className="section-title reveal reveal-delay-1">What Our Customers<br /><em>Are Saying</em></h2>
        </div>
        <div className="testimonials-track-wrap">
          <div className="testimonials-track">
            {[...testimonials, ...testimonials].map((text, idx) => (
              <div className="testimonial-card" key={`test-${idx}`}>
                <div className="t-stars">★★★★★</div>
                <div className="t-text">&quot;{text}&quot;</div>
                <div className="t-author"><div className="t-avatar">NM</div><div><div className="t-name">NOVAMEL Customer</div><div className="t-loc">Morocco</div></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery">
        <div className="container">
          <div className="benefits-header">
            <div className="section-label reveal benefits-label">Visual Story</div>
            <h2 className="section-title reveal reveal-delay-1 benefits-title">The <em>World</em> of Novamel</h2>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item g-tall gi-honey reveal"><div className="g-inner"><span>🍯</span></div><span className="g-caption">Raw Atlas Honey</span></div>
            <div className="gallery-item gi-green reveal reveal-delay-1"><div className="g-inner"><span>🌿</span></div><span className="g-caption">Wild Thyme Fields</span></div>
            <div className="gallery-item gi-cream reveal reveal-delay-2"><div className="g-inner"><span>🫙</span></div><span className="g-caption">Artisan Jars</span></div>
            <div className="gallery-item g-tall gi-brown reveal reveal-delay-1"><div className="g-inner"><span>🥜</span></div><span className="g-caption">Premium Nuts</span></div>
            <div className="gallery-item g-wide gi-sage reveal"><div className="g-inner"><span>🏔️</span></div><span className="g-caption">Atlas Mountains Origin</span></div>
            <div className="gallery-item gi-amber reveal reveal-delay-1"><div className="g-inner"><span>🌸</span></div><span className="g-caption">Damask Rose</span></div>
            <div className="gallery-item gi-nut reveal reveal-delay-2"><div className="g-inner"><span>🍑</span></div><span className="g-caption">Dried Fruits</span></div>
          </div>
        </div>
      </section>

      <section id="faq" className="faq-section">
        <div className="container">
          <div className="benefits-header">
            <div className="section-label reveal benefits-label">Questions</div>
            <h2 className="section-title reveal reveal-delay-1 benefits-title">Frequently Asked<br /><em>Questions</em></h2>
          </div>
          <div className="faq-wrap">
            {faqs.map((item, idx) => (
              <div className={`faq-item reveal ${openFaq === idx ? 'open' : ''}`} key={item.q}>
                <button className="faq-q" onClick={() => setOpenFaq((prev) => (prev === idx ? -1 : idx))}>
                  {item.q}
                  <span className="faq-chevron">▾</span>
                </button>
                <div className="faq-a">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-inner">
          <div className="section-label">Ready to taste Morocco?</div>
          <h2 className="cta-title">Experience the <em>Taste of<br />Pure Nature</em></h2>
          <p className="cta-sub">Free delivery on orders above 300 MAD - Ships within 48 hours - 100% satisfaction guaranteed</p>
          <div className="cta-btns">
            <a href="#products" className="btn-gold">Shop All Products</a>
            <a href="#story" className="btn-outline cta-outline">Our Story</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-grid">
          <div>
            <div className="footer-brand-name">NOVAMEL</div>
            <span className="footer-brand-arabic">طاقة طبيعية</span>
            <p className="footer-brand-desc">A Moroccan brand rooted in heritage and crafted for the modern lifestyle.</p>
          </div>
          <div>
            <div className="footer-col-title">Products</div>
            <ul className="footer-links">
              <li><a href="#products">Atlas Wild Honey</a></li>
              <li><a href="#products">Honey & Nut Fusion</a></li>
              <li><a href="#products">Thyme Blossom Honey</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              <li><a href="#story">Our Story</a></li>
              <li><a href="#benefits">Sourcing & Ethics</a></li>
              <li><a href="#faq">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Contact</div>
            <div className="footer-contact-item"><span className="footer-contact-icon">📍</span><span>Marrakech, Morocco</span></div>
            <div className="footer-contact-item"><span className="footer-contact-icon">📧</span><span>hello@novamel.ma</span></div>
            <div className="footer-contact-item"><span className="footer-contact-icon">💬</span><span>+212 600 000 000</span></div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© 2026 NOVAMEL. All rights reserved.</div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </>
  );
}