import React from "react";

export default function ProductInfo() {
  return (
    <div className="product-info">
      <h1>Manuka Honey</h1>
      <p className="subtitle">UMF 24+ | MGO 1122+</p>

      {/* Reviews */}
      <div className="reviews">
        <span className="stars">★★★★★</span>
        <span className="count">(120 reviews)</span>
      </div>

      {/* Price & Button */}
      <div className="price-section">
        <span className="price">₹8,999</span>
        <button className="btn">Add to Cart</button>
      </div>

      {/* Description */}
      <p className="description">
        Premium New Zealand Manuka honey with UMF 24+ and MGO 1122+. Perfect for
        boosting immunity, skincare, and general wellness.
      </p>
    </div>
  );
}
