import { useState, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import "./Products.css";

const products = [
  {
    name: "รองเท้าผ้าใบสปอร์ต",
    description: "รองเท้าผ้าใบสไตล์สปอร์ต สวมใส่สบาย เหมาะสำหรับการออกกำลังกาย",
    price: 1200,
    image: "https://via.placeholder.com/300x200?text=Sport+Shoes",
    category: "รองเท้า",
    rating: 4.5,
    inStock: true
  },
  {
    name: "เสื้อยืดคอกลม",
    description: "เสื้อยืดคอกลม ผ้าฝ้าย 100% สวมใส่สบาย เหมาะสำหรับใส่ในชีวิตประจำวัน",
    price: 450,
    image: "https://via.placeholder.com/300x200?text=T-Shirt",
    category: "เสื้อผ้า",
    rating: 4.2,
    inStock: true
  },
  {
    name: "หมวกเบสบอล",
    description: "หมวกเบสบอลสไตล์สปอร์ต ป้องกันแสงแดดได้ดี มีหลายสีให้เลือก",
    price: 300,
    image: "https://via.placeholder.com/300x200?text=Baseball+Cap",
    category: "หมวก",
    rating: 4.0,
    inStock: false
  },
  {
    name: "กระเป๋าสะพาย",
    description: "กระเป๋าสะพายสไตล์แคชชวล เนื้อผ้าคุณภาพดี มีช่องเก็บของหลายช่อง",
    price: 800,
    image: "https://via.placeholder.com/300x200?text=Shoulder+Bag",
    category: "กระเป๋า",
    rating: 4.3,
    inStock: true
  },
  {
    name: "กางเกงยีนส์",
    description: "กางเกงยีนส์สไตล์สตรีท เนื้อผ้ายีนส์คุณภาพดี มีหลายไซส์",
    price: 950,
    image: "https://via.placeholder.com/300x200?text=Jeans",
    category: "เสื้อผ้า",
    rating: 4.1,
    inStock: true
  },
  {
    name: "รองเท้าแตะ",
    description: "รองเท้าแตะสไตล์แคชชวล สวมใส่สบาย เหมาะสำหรับใส่ในบ้าน",
    price: 250,
    image: "https://via.placeholder.com/300x200?text=Slippers",
    category: "รองเท้า",
    rating: 3.8,
    inStock: true
  }
];

const categories = ["ทั้งหมด", "เสื้อผ้า", "รองเท้า", "หมวก", "กระเป๋า"];

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [sortBy, setSortBy] = useState("name");
  const [priceRange, setPriceRange] = useState(2000);
  const [showInStockOnly, setShowInStockOnly] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "ทั้งหมด" || product.category === selectedCategory;
      const matchesPrice = product.price <= priceRange;
      const matchesStock = !showInStockOnly || product.inStock;
      
      return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, sortBy, priceRange, showInStockOnly]);

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>สินค้าทั้งหมด</h1>
        <p>ค้นพบสินค้าคุณภาพดีมากมายในร้านค้าของเรา</p>
      </div>

      <div className="products-container">
        <aside className="filters-sidebar">
          <div className="filter-section">
            <h3>ค้นหา</h3>
            <input
              type="text"
              placeholder="ค้นหาสินค้า..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-section">
            <h3>หมวดหมู่</h3>
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-filter ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>เรียงลำดับ</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="name">ชื่อสินค้า A-Z</option>
              <option value="price-low">ราคาต่ำ-สูง</option>
              <option value="price-high">ราคาสูง-ต่ำ</option>
              <option value="rating">คะแนนรีวิว</option>
            </select>
          </div>

          <div className="filter-section">
            <h3>ช่วงราคา</h3>
            <div className="price-range">
              <input
                type="range"
                min="0"
                max="2000"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="price-slider"
              />
              <div className="price-display">
                ฿0 - ฿{priceRange.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="filter-section">
            <label className="stock-filter">
              <input
                type="checkbox"
                checked={showInStockOnly}
                onChange={(e) => setShowInStockOnly(e.target.checked)}
              />
              <span>แสดงเฉพาะสินค้าที่มีในคลัง</span>
            </label>
          </div>
        </aside>

        <main className="products-main">
          <div className="products-info">
            <p>พบสินค้า {filteredAndSortedProducts.length} รายการ</p>
          </div>

          {filteredAndSortedProducts.length > 0 ? (
            <div className="products-grid">
              {filteredAndSortedProducts.map((product, index) => (
                <ProductCard
                  key={index}
                  name={product.name}
                  description={product.description}
                  price={product.price}
                  image={product.image}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>ไม่พบสินค้า</h3>
              <p>ลองปรับเงื่อนไขการค้นหาหรือหมวดหมู่ดูครับ</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
