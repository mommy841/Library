import React from "react";
import "./Shopping.css";
import { useCart } from "../Cartcontext/CartContext";

const Shopping = () => {
  const { addToCart } = useCart();
  const products = [
    {
      id: 1,
      title: "Book One",
      price: 9.99,
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
      description: "An inspiring tale of adventure and courage that will keep you turning pages."
    },
    {
      id: 2,
      title: "Book Two",
      price: 14.99,
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
      description: "A thrilling mystery novel packed with twists and unforgettable characters."
    },
    {
      id: 3,
      title: "Book Three",
      price: 7.99,
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66",
      description: "A heartfelt story of love and loss, beautifully written and deeply emotional."
    },
    {
      id: 4,
      title: "Book Four",
      price: 11.99,
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      description: "A collection of essays exploring the power of creativity and imagination."
    },
    {
      id: 5,
      title: "Book Five",
      price: 13.49,
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      description: "An epic fantasy adventure filled with magic, dragons, and destiny."
    },
    {
      id: 6,
      title: "Book Six",
      price: 16.99,
      image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d",
      description: "A guide to mindfulness and personal growth for modern-day living."
    },
  ];

  return (
    <div className="shopping-page">
      <h2>Shopping</h2>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-item">
            <img src={product.image} alt={product.title} loading="lazy" />
            <h3>{product.title}</h3>
            <p className="description">{product.description}</p>
            <p className="price">${product.price.toFixed(2)}</p>
            
            <button className="add-to-cart" onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shopping