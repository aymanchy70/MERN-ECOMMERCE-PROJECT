import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import ProductCard from "../../components/product/ProductCard";
import { Product } from "../../types";
import API from "../../utils/api";
const WishlistPage: React.FC = () => {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    API.get("/wishlist")
      .then(({ data }) => setWishlist(data.wishlist))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);
  if (loading)
    return (
      <div className="page-loader">
        <div className="spinner" />
      </div>
    );
  return (
    <div
      style={{
        padding: "48px 0 80px",
        background: "linear-gradient(180deg, #FAFAFA 0%, #F5F0E8 100%)",
        minHeight: "80vh",
      }}
    >
      <div className="container">
        <h1
          style={{
            marginBottom: 32,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: "var(--font-heading)",
            fontSize: 32,
            fontWeight: 700,
            color: "#1A1A1A",
          }}
        >
          <FiHeart color="#B8860B" /> My Scent Wishlist
        </h1>
        {wishlist.length === 0 ? (
          <div
            className="empty-state"
            style={{
              textAlign: "center",
              padding: "60px 20px",
              background: "white",
              borderRadius: 2,
              border: "1px solid rgba(212,175,55,0.15)",
            }}
          >
            <div style={{ fontSize: 64, color: "#B8860B", marginBottom: 16 }}>
              <FiHeart size={64} />
            </div>
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                color: "#1A1A1A",
                marginBottom: 8,
              }}
            >
              Your wishlist is empty
            </h3>
            <p
              style={{
                color: "#757575",
                marginBottom: 24,
                fontFamily: "var(--font-accent)",
              }}
            >
              Save your favorite fragrances to revisit later
            </p>
            <Link to="/products" className="btn btn-primary">
              Explore Fragrances
            </Link>
          </div>
        ) : (
          <div className="grid grid-4">
            {wishlist.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default WishlistPage;
