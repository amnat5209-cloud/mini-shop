import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

type ProductCardProps = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
};

const ProductCard: React.FC<ProductCardProps> = ({ id, name, description, price, image }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();

  const formatPrice = (price: number) => {
    return price.toLocaleString('th-TH');
  };

  const handleAddToCart = () => {
    addItem({
      id,
      name,
      price,
      image,
    });
  };

  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-image-container">
        <img 
          src={image} 
          alt={name} 
          className="product-image"
        />
        <div className="product-overlay">
          <button className="quick-view-btn">
            👁️ ดูด่วน
          </button>
        </div>
        <div className="product-badge">
          <span className="badge-text">ใหม่</span>
        </div>
      </div>
      
      <div className="product-content">
        <h3 className="product-name">{name}</h3>
        <p className="product-description">{description}</p>
        
        <div className="product-footer">
          <div className="product-price">
            <span className="price-amount">{formatPrice(price)}</span>
            <span className="price-currency">บาท</span>
          </div>
          
          <div className="product-actions">
            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
            >
              🛒 เพิ่มลงตะกร้า
            </button>
            <button className="wishlist-btn">
              ❤️
            </button>
          </div>
        </div>
        
        <div className="product-rating">
          <div className="stars">
            ⭐⭐⭐⭐⭐
          </div>
          <span className="rating-text">(4.5)</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;