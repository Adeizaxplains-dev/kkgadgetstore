
import { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import './storefront-redesign.css';

const WA = '2349064496262';

const money = (value) =>
  `₦${Number(value || 0).toLocaleString('en-NG')}`;

export default function Storefront() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api('/products')
      .then(data => {
        setProducts(data.products || []);
      })
      .catch(() => {
        setError(
          'Products could not be loaded. Please contact the store.'
        );
      });
  }, []);

  const categories = [
    'All',
    ...new Set(products.map(p => p.category).filter(Boolean))
  ];

  const visible =
    category === 'All'
      ? products
      : products.filter(p => p.category === category);

  const enquiryLink = (product) =>
    `https://wa.me/${WA}?text=${encodeURIComponent(
      `Hello Kelly & Kings, I am interested in ${product.name}. Please share current price and availability.`
    )}`;

  const generalEnquiry =
    `https://wa.me/${WA}?text=${encodeURIComponent(
      'Hello Kelly & Kings, I would like to make an enquiry.'
    )}`;

  return (
    <>
      {/* HEADER */}
      <header className="kk-header">
        <a className="kk-brand" href="/">
          <img src="/public-logo.png" alt="Kelly & Kings logo" />
          <span>
            Kelly & Kings
            <small>TECH</small>
          </span>
        </a>

        <nav>
          <a href="#products">Shop</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
          <a className="kk-admin" href="/admin/login">
            Admin
          </a>
        </nav>
      </header>

      {/* FULL BACKGROUND HERO */}
      <section className="hero-background">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="kk-eyebrow">
            KELLY & KINGS TECH · GADGET STORE
          </span>

          <h1>
            The right technology.
            <br />
            <em>For your everyday life.</em>
          </h1>

          <p className="hero-description">
            Discover smartphones, gadgets, accessories and reliable
            technical support — all in one place.
          </p>

          <div className="hero-actions">
            <a className="kk-primary-btn" href="#products">
              Explore Collection <span>→</span>
            </a>

            <a
              className="kk-primary-btn hero-contact"
              href={generalEnquiry}
              target="_blank"
              rel="noreferrer"
            >
              Contact Us ↗
            </a>
          </div>
        </div>
      </section>

      {/* TRUST FEATURES */}
      <section className="kk-trust">
        <div>
          <b>✓</b>
          <span>
            <strong>Trusted Store</strong>
            <small>Shop with confidence</small>
          </span>
        </div>

        <div>
          <b>➜</b>
          <span>
            <strong>Fast Enquiries</strong>
            <small>We're ready to help</small>
          </span>
        </div>

        <div>
          <b>◉</b>
          <span>
            <strong>Expert Support</strong>
            <small>Here to help</small>
          </span>
        </div>

        <div>
          <b>★</b>
          <span>
            <strong>Quality Products</strong>
            <small>Gadgets and accessories</small>
          </span>
        </div>
      </section>

      <main>
        {/* PRODUCT COLLECTION */}
        <section id="products" className="kk-collection">
          <div className="kk-section-heading">
            <div>
              <span className="kk-eyebrow kk-blue">
                THE COLLECTION
              </span>

              <h2>Explore our products</h2>

              <p>
                Find the technology that fits your everyday needs.
              </p>
            </div>

            <span className="kk-price-note">
              Contact us to confirm current prices and availability.
            </span>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="kk-filters">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? 'selected' : ''}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {error && (
            <p className="kk-error">{error}</p>
          )}

          {/* PRODUCT GRID */}
          <div className="kk-product-grid">
            {visible.map(product => (
              <article
                className="kk-product-card"
                key={product._id}
              >
                <div className="kk-product-image">
                  {product.images?.[0]?.url ? (
                    <img
                      src={product.images[0].url}
                      alt={
                        product.images[0].alt || product.name
                      }
                    />
                  ) : (
                    <span className="kk-image-placeholder">
                      KK
                    </span>
                  )}

                  <span
                    className={`kk-stock ${
                      product.availability === 'in_stock'
                        ? 'available'
                        : 'unavailable'
                    }`}
                  >
                    {product.availability === 'in_stock'
                      ? 'IN STOCK'
                      : 'OUT OF STOCK'}
                  </span>

                  <span className="kk-category-tag">
                    {product.category}
                  </span>
                </div>

                <div className="kk-product-content">
                  <h3>{product.name}</h3>

                  <p className="kk-description">
                    {product.description ||
                      'Contact us for product details.'}
                  </p>

                  <div className="kk-card-bottom">
                    <div className="kk-price-panel">
                      <small>PRICE</small>

                      <strong>
                        {product.priceOnRequest ||
                        product.price == null
                          ? 'Contact for price'
                          : money(product.price)}
                      </strong>
                    </div>

                    <button
                      className="kk-details-btn"
                      onClick={() => setSelected(product)}
                    >
                      View Details <span>→</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {!error && visible.length === 0 && (
            <div className="kk-empty">
              <h3>No products listed yet</h3>
              <p>
                Check back soon or contact the store for available
                products.
              </p>
            </div>
          )}
        </section>

        {/* SERVICES */}
        <section id="services" className="kk-service">
          <div>
            <span className="kk-eyebrow">
              REPAIRS & TECHNICAL SERVICES
            </span>

            <h2>
              Tech problems? Let's find a solution.
            </h2>

            <p>
              Phone repair enquiries, flashing and unlocking,
              CCTV and DSTV installation.
            </p>
          </div>

          <a
            className="kk-light-btn"
            href={generalEnquiry}
            target="_blank"
            rel="noreferrer"
          >
            Request a Service →
          </a>
        </section>

        {/* CONTACT */}
        <section id="contact" className="kk-contact">
          <div>
            <span className="kk-eyebrow kk-blue">
              VISIT OR CONTACT US
            </span>

            <h2>Let's get you connected.</h2>

            <p>
              99 Pipeline Avenue, by Ogunshakin Junction,
              Isashi, Lagos.
            </p>
          </div>

          <a
            href={generalEnquiry}
            className="kk-whatsapp"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp 0906 449 6262 →
          </a>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="kk-footer">
        © {new Date().getFullYear()} Kelly & Kings Tech · Gadget Store
      </footer>

      {/* PRODUCT DETAILS MODAL */}
      {selected && (
        <div
          className="kk-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div
            className="kk-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} details`}
            onClick={event => event.stopPropagation()}
          >
            <button
              className="kk-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              ×
            </button>

            <div className="kk-modal-image">
              {selected.images?.[0]?.url && (
                <img
                  src={selected.images[0].url}
                  alt={selected.name}
                />
              )}
            </div>

            <div className="kk-modal-info">
              <span className="kk-eyebrow kk-blue">
                {selected.category}
              </span>

              <h2>{selected.name}</h2>

              <p>{selected.description}</p>

              <div className="kk-price-panel">
                <small>PRICE</small>

                <strong>
                  {selected.priceOnRequest ||
                  selected.price == null
                    ? 'Contact for price'
                    : money(selected.price)}
                </strong>
              </div>

              <p className="kk-modal-stock">
                {selected.availability === 'in_stock'
                  ? 'In stock'
                  : 'Currently unavailable'}
              </p>

              <a
                className="kk-primary-btn"
                href={enquiryLink(selected)}
                target="_blank"
                rel="noreferrer"
              >
                Enquire on WhatsApp →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
