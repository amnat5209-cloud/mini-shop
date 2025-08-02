import React from "react";

type ProductCardProps = {
  name: string;
  description: string;
  price: number;
  image: string;
};

const ProductCard: React.FC<ProductCardProps> = ({ name, description, price, image }) => {
  return (
    <div style={{
      border: "1px solid #ccc", borderRadius: "8px", padding: "1rem", width: "200px"
    }}>
      <img src={image} alt={name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
      <h2>{name}</h2>
      <p>{description}</p>
      <p><strong>{price} บาท</strong></p>
    </div>
  );
};

export default ProductCard;