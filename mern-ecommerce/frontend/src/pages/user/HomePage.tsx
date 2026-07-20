import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import {
  FiArrowRight,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeadphones,
  FiStar,
} from "react-icons/fi";
import ProductCard from "../../components/product/ProductCard";
import { Product, Category } from "../../types";
import API from "../../utils/api";
import "./HomePage.css";

interface HeroSlide {
  bg: string;
  title: string;
  subtitle: string;
  cta: string;
  link: string;
}

interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

const heroSlides: HeroSlide[] = [
  {
    bg: "linear-gradient(135deg,#191614 0%,#4a3022 100%)",
    title: "Find Your Signature Aura",
    subtitle:
      "Artisan blends crafted from the world's finest floral, woody, and citrus accords.",
    cta: "Explore Collection",
    link: "/products",
  },
  {
    bg: "linear-gradient(135deg,#261913 0%,#8f5a3c 100%)",
    title: "The Summer Scent Edit",
    subtitle:
      "Fresh, vibrant, and elegant arrivals chosen for warm days and unforgettable nights.",
    cta: "Shop New Arrivals",
    link: "/products?sort=newest",
  },
  {
    bg: "linear-gradient(135deg,#1d1a17 0%,#5f3d2e 100%)",
    title: "Luxury Gifting Reimagined",
    subtitle:
      "Premium perfume sets and exquisite travel sizes designed for thoughtful gifting.",
    cta: "Browse Gift Sets",
    link: "/products?featured=true",
  },
];

const features: Feature[] = [
  {
    icon: <FiTruck />,
    title: "Express Delivery",
    desc: "Free on orders over BDT 1000",
  },
  {
    icon: <FiShield />,
    title: "100% Authentic",
    desc: "Directly from the makers",
  },
  {
    icon: <FiRefreshCw />,
    title: "Easy Returns",
    desc: "Simple 7-day policy",
  },
  {
    icon: <FiHeadphones />,
    title: "Scent Concierge",
    desc: "Expert personal guidance",
  },
];

const HomePage: React.FC = () => {
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [t, f, c, n] = await Promise.all([
          API.get("/products/trending"),
          API.get("/products?featured=true&limit=8"),
          API.get("/categories"),
          API.get("/products?sort=newest&limit=8"),
        ]);
        setTrendingProducts(t.data.products);
        setFeaturedProducts(f.data.products);
        setCategories(c.data.categories.slice(0, 8));
        setNewArrivals(n.data.products);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 1000,
    fade: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5500,
    pauseOnHover: true,
    arrows: false,
    customPaging: (i: number) => <div className="custom-dot"></div>,
  };

  if (loading) {
    return (
      <div className="modern-loader">
        <div className="loader-ring"></div>
        <span>ScentLux</span>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* --- HERO SECTION --- */}
      <section className="hero-section">
        <div className="hero-slider-container">
          <Slider {...sliderSettings}>
            {heroSlides.map((slide, i) => (
              <div key={i}>
                <div className="hero-slide" style={{ background: slide.bg }}>
                  <div className="hero-overlay-graphic"></div>
                  <div className="container relative z-10">
                    <div className="hero-glass-card">
                      <div className="hero-badge">
                        <FiStar className="badge-icon" /> Premium Atelier
                      </div>
                      <h1 className="hero-title">{slide.title}</h1>
                      <p className="hero-subtitle">{slide.subtitle}</p>
                      <Link to={slide.link} className="hero-cta-btn">
                        <span>{slide.cta}</span>
                        <div className="cta-icon-box">
                          <FiArrowRight />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* --- FLOATING FEATURES SECTION --- */}
      <section className="features-section floating-features">
        <div className="container">
          <div className="features-glass-panel">
            {features.map((f, i) => (
              <div key={i} className="modern-feature-item">
                <div className="modern-feature-icon">{f.icon}</div>
                <div className="modern-feature-text">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CATEGORIES SECTION --- */}
      {categories.length > 0 && (
        <section className="section categories-section">
          <div className="container">
            <div className="modern-section-header">
              <div className="header-text-content">
                <h2 className="modern-title">Discover Families</h2>
                <p className="modern-subtitle">
                  Find your next signature scent by fragrance type.
                </p>
              </div>
              <Link to="/products" className="modern-view-btn">
                All Categories <FiArrowRight />
              </Link>
            </div>
            <div className="modern-categories-grid">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/products?category=${cat._id}`}
                  className="modern-category-card"
                >
                  <div className="cat-img-box">
                    {cat.image ? (
                      <img src={cat.image} alt={cat.name} />
                    ) : (
                      <div className="placeholder-bg" />
                    )}
                    <div className="cat-overlay">
                      <span className="cat-explore">Explore</span>
                    </div>
                  </div>
                  <h4 className="cat-name">{cat.name}</h4>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* --- TRENDING PRODUCTS --- */}
      {trendingProducts.length > 0 && (
        <section className="section products-section bg-soft-blend">
          <div className="container">
            <div className="modern-section-header">
              <div className="header-text-content">
                <h2 className="modern-title">Trending Scents</h2>
                <p className="modern-subtitle">
                  Our community's current favorites.
                </p>
              </div>
              <Link to="/products?trending=true" className="modern-view-btn">
                Shop Trending <FiArrowRight />
              </Link>
            </div>
            <div className="modern-product-grid">
              {trendingProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* --- MODERN PROMO BANNER --- */}
      <section className="modern-promo-section">
        <div className="container">
          <div className="promo-bento-box">
            <div className="promo-content-side">
              <span className="promo-tag">Exclusive Offer</span>
              <h2 className="promo-huge-text">Elevate Your Presence.</h2>
              <p className="promo-desc">
                Take <strong>20% off</strong> your very first order. Use code{" "}
                <span className="highlight-code">SCENT20</span> at checkout.
              </p>
              <Link to="/products" className="promo-cta-btn">
                Claim Offer Now <FiArrowRight />
              </Link>
            </div>
            <div className="promo-graphic-side">
              {/* Abstract CSS Graphic to make it look premium */}
              <div className="circle-1"></div>
              <div className="circle-2"></div>
              <div className="glass-pane"></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURED & NEW ARRIVALS --- */}
      {featuredProducts.length > 0 && (
        <section className="section products-section">
          <div className="container">
            <div className="modern-section-header">
              <div className="header-text-content">
                <h2 className="modern-title">Curated For You</h2>
                <p className="modern-subtitle">
                  Handpicked selections from our experts.
                </p>
              </div>
              <Link to="/products?featured=true" className="modern-view-btn">
                View All <FiArrowRight />
              </Link>
            </div>
            <div className="modern-product-grid">
              {featuredProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
