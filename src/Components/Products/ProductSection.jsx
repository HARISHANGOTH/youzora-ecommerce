import React, { useEffect, useState } from "react";
import axios from "axios";
import defaultImage from "./images/default-image.jpg";
import { Link, useParams } from "react-router-dom";
import "./StoreProductSection.css";   // ⭐ NEW CSS FILE

const ProductSection = () => {
  const { store } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const currentStore = store || localStorage.getItem("currentStore") || "anha";
    localStorage.setItem("currentStore", currentStore);

    axios
      .get(`http://localhost:8080/api/store/home?store=${currentStore}`)
      .then((res) => {
        if (res.data.products) {
          const withImages = res.data.products.map((p) => ({
            ...p,
            imageUrl: p.imageUrl || defaultImage,
          }));
          setProducts(withImages);
        }
      })
      .catch((err) => console.error("Error loading products:", err));
  }, [store]);

  return (
    <section className="store-products-section">
      <h2 className="store-products-title">Products</h2>

      <div className="store-products-grid">
        {products.map((product) => (
          <div key={product.productId} className="store-product-card">

            {/* Discount */}
            {product.discount > 0 && (
              <div className="store-discount-badge">-{product.discount}%</div>
            )}

            {/* Image */}
            <Link to={`/${store}/product/${product.productId}`}>
              <div className="store-product-image-container">
                <img
                  src={product.imageUrl}
                  alt={product.productName}
                  className="store-product-image"
                  onError={(e) => (e.target.src = defaultImage)}
                />
              </div>
            </Link>

            {/* Wishlist */}
            <button className="store-wishlist-btn">❤️</button>

            {/* Info */}
            <div className="store-product-info">
              <p className="store-product-name">
                {product.productName.length > 32
                  ? product.productName.substring(0, 32) + "..."
                  : product.productName}
              </p>

              <div className="store-product-price-box">
                <span className="store-price-final">₹{product.specialPrice}</span>
                <span className="store-price-original">₹{product.price}</span>
              </div>

              <button className="store-add-cart-btn">Add to Cart</button>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
