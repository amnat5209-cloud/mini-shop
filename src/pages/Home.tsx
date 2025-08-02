import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const features = [
    {
      icon: "🚚",
      title: "จัดส่งฟรี",
      description: "จัดส่งฟรีทั่วประเทศเมื่อสั่งซื้อครบ 1,000 บาท"
    },
    {
      icon: "🛡️",
      title: "รับประกันสินค้า",
      description: "รับประกันสินค้าทุกชิ้น 7 วัน"
    },
    {
      icon: "💳",
      title: "ชำระเงินง่าย",
      description: "รองรับการชำระเงินหลากหลายวิธี"
    },
    {
      icon: "📞",
      title: "บริการลูกค้า",
      description: "บริการลูกค้าตลอด 24 ชั่วโมง"
    }
  ];

  const categories = [
    { 
      name: "เสื้อผ้า", 
      icon: "👕", 
      count: 150,
      image: "/Jean.jpg"
    },
    { 
      name: "รองเท้า", 
      icon: "👟", 
      count: 80,
      image: "/shoes.jpg"
    },
    { 
      name: "กระเป๋า", 
      icon: "👜", 
      count: 60,
      image: "/bag.jpg"
    },
    { 
      name: "หมวก", 
      icon: "🧢", 
      count: 45,
      image: "/baseball-hat.jpg"
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            ยินดีต้อนรับสู่ <span className="highlight">Mini Shop</span>
          </h1>
          <p className="hero-description">
            ร้านค้าออนไลน์ที่รวบรวมสินค้าคุณภาพดี ราคาเป็นมิตร 
            พร้อมบริการจัดส่งรวดเร็วและปลอดภัย
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">
              ดูสินค้าทั้งหมด
            </Link>
            <button className="btn btn-outline">
              เรียนรู้เพิ่มเติม
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="/shoe-spoty.jpg" 
            alt="สินค้าคุณภาพดีจาก Mini Shop" 
            className="hero-main-image"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-header">
          <h2>ทำไมต้องเลือกเรา</h2>
          <p>บริการที่เหนือกว่าด้วยความใส่ใจในทุกรายละเอียด</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="section-header">
          <h2>หมวดหมู่สินค้า</h2>
          <p>เลือกดูสินค้าตามหมวดหมู่ที่คุณสนใจ</p>
        </div>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <Link key={index} to="/products" className="category-card">
              <div className="category-image">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="category-img"
                />
              </div>
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>{category.count} รายการ</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>พร้อมเริ่มช้อปปิ้งแล้วหรือยัง?</h2>
          <p>ค้นพบสินค้าคุณภาพดีมากมายในร้านค้าของเรา</p>
          <Link to="/products" className="btn btn-primary btn-large">
            เริ่มช้อปปิ้งเลย
          </Link>
        </div>
      </section>
    </div>
  );
}
