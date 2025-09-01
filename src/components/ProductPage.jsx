import React from "react";
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";
import "../App.css";

export default function ProductPage() {
  return (
    <div className="product-page">
      <div className="product-container">
        
        <ProductGallery />

        
        <ProductInfo />
      </div>
    </div>
  );
}
