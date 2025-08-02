import ProductCard from "../components/ProductCard";

const products = [
  {
    name: "รองเท้า",
    description: "รองเท้าสีขาวสุดเท่",
    price: 1200,
    image: "https://via.placeholder.com/200x150?text=Shoes"
  },
  {
    name: "เสื้อยืด",
    description: "เสื้อยืดสบายๆ ใส่ได้ทุกวัน",
    price: 450,
    image: "https://via.placeholder.com/200x150?text=Shirt"
  },
  {
    name: "หมวก",
    description: "หมวกแฟชั่นล้ำๆ",
    price: 300,
    image: "https://via.placeholder.com/200x150?text=Hat"
  }
];

export default function Products() {
  return (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      {products.map((p, index) => (
        <ProductCard key={index} {...p} />
      ))}
    </div>
  );
}
