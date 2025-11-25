import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../AxiosInstance";
import "./ProductDetails.css";

function ProductDetails() {
  const { store, productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeImage, setActiveImage] = useState("");

  // FETCH PRODUCT
  useEffect(() => {
    axios.get(`/products/${productId}`).then((res) => {
      const prod = res.data?.content?.[0];
      if (prod) {
        setProduct(prod);
        setActiveImage(prod.imageUrl || prod.image);
      }
    });
  }, [productId]);

  // FETCH RELATED
  useEffect(() => {
    if (!product?.categoryId) return;

    axios
      .get(`/products/categories/${product.categoryId}/products`)
      .then((res) => {
        const list = res.data?.content || [];
        const filtered = list.filter((p) => p.productId !== product.productId);
        setRelatedProducts(filtered.slice(0, 6));
      });
  }, [product]);

  if (!product) return <h2 className="loading-text">Loading...</h2>;

  return (
    <div className="pd-wrapper">

      {/* MAIN PRODUCT CARD */}
      <div className="pd-container">

        {/* LEFT SIDE IMAGES */}
        <div className="pd-left">
          <img src={activeImage} className="pd-main-img" alt="" />

          <div className="pd-thumb-row">
            {[product.imageUrl, ...(product.extraImages || [])]
              .filter(Boolean)
              .map((img, index) => (
                <div
                  key={index}
                  className={`pd-thumb ${activeImage === img ? "active" : ""}`}
                  onClick={() => setActiveImage(img)}
                >
                  <img src={img} alt="" />
                </div>
              ))}
          </div>
        </div>

        {/* RIGHT SIDE DETAILS */}
        <div className="pd-right">
          <h1 className="pd-title">{product.productName}</h1>

          <div className="pd-price-section">
            <span className="pd-final">₹ {product.specialPrice}</span>
            <span className="pd-mrp">₹ {product.price}</span>
            <span className="pd-off">{product.discount}% OFF</span>
          </div>

          <p className="pd-desc">{product.description}</p>

          <div className="pd-info">
            <p>Stock: {product.quantity}</p>
            <p>Category: {product.categoryId}</p>
          </div>

          <div className="pd-trust-group">
            <div className="pd-trust-item">🚚 Free Delivery</div>
            <div className="pd-trust-item">🔒 Secure Payment</div>
            <div className="pd-trust-item">🔄 7-Day Return</div>
          </div>

          <div className="pd-btn-row">
            <button className="pd-add-btn">Add to Cart</button>
            <button className="pd-wish-btn">❤️ Wishlist</button>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <h2 className="related-heading">You May Also Like</h2>

      <div className="related-grid">
        {relatedProducts.map((item) => (
          <div
            key={item.productId}
            className="related-card"
            onClick={() => navigate(`/${store}/product/${item.productId}`)}
          >
            <img src={item.imageUrl || item.image} className="related-img" />
            <div className="related-name">{item.productName}</div>
            <div className="related-price">₹ {item.specialPrice}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductDetails;
