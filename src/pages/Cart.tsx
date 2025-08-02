import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const { state, removeItem, updateQuantity, clearCart } = useCart();

  const formatPrice = (price: number) => {
    return price.toLocaleString('th-TH');
  };

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity >= 0) {
      updateQuantity(id, newQuantity);
    }
  };

  if (state.items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-header">
          <h1>ตะกร้าสินค้า</h1>
        </div>
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>ตะกร้าสินค้าว่าง</h2>
          <p>ยังไม่มีสินค้าในตะกร้า</p>
          <a href="/products" className="btn btn-primary">
            ไปเลือกสินค้า
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>ตะกร้าสินค้า</h1>
        <p>สินค้า {state.itemCount} ชิ้น</p>
      </div>

      <div className="cart-container">
        <div className="cart-items">
          {state.items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>
              
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <div className="cart-item-price">
                  ฿{formatPrice(item.price)} / ชิ้น
                </div>
              </div>
              
              <div className="cart-item-quantity">
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span className="quantity-display">{item.quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              
              <div className="cart-item-total">
                ฿{formatPrice(item.price * item.quantity)}
              </div>
              
              <button
                className="remove-item-btn"
                onClick={() => removeItem(item.id)}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>สรุปคำสั่งซื้อ</h2>
          
          <div className="summary-item">
            <span>จำนวนสินค้า:</span>
            <span>{state.itemCount} ชิ้น</span>
          </div>
          
          <div className="summary-item">
            <span>ราคารวม:</span>
            <span>฿{formatPrice(state.total)}</span>
          </div>
          
          <div className="summary-item">
            <span>ค่าจัดส่ง:</span>
            <span>ฟรี</span>
          </div>
          
          <div className="summary-divider"></div>
          
          <div className="summary-total">
            <span>ราคารวมทั้งหมด:</span>
            <span>฿{formatPrice(state.total)}</span>
          </div>
          
          <div className="cart-actions">
            <button className="btn btn-outline" onClick={clearCart}>
              ล้างตะกร้า
            </button>
            <button className="btn btn-primary btn-large">
              ดำเนินการสั่งซื้อ
            </button>
          </div>
          
          <div className="free-shipping-notice">
            🚚 จัดส่งฟรีเมื่อสั่งซื้อครบ ฿1,000
          </div>
        </div>
      </div>
    </div>
  );
} 