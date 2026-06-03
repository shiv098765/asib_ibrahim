import React from 'react';
import './Product.css';
import Apple from '../assets/Apple.png';
import Banana from '../assets/Banana.png';
import Pomogranates from '../assets/Pomogranates.png';
import Mongo from '../assets/Mongo.png';
import Grapes from '../assets/Grapes.png';

const products = [
  {
    id: 1,
    name: 'Apples',
    description: 'Fresh and crisp apples from the finest orchards',
    badge: 'PREMIUM',
    gradient: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)',
    image: Apple
  },
  {
    id: 2,
    name: 'Bananas',
    description: 'Sweet and ripe bananas perfect for any time',
    badge: 'BEST SELLER',
    gradient: 'linear-gradient(135deg, #fff9c4 0%, #fff59d 100%)',
    image: Banana
  },
  {
    id: 3,
    name: 'Pomegranates',
    description: 'Juicy pomegranates packed with antioxidants',
    badge: 'SEASONAL',
    gradient: 'linear-gradient(135deg, #fce4ec 0%, #f48fb1 100%)',
    image: Pomogranates
  },
  {
    id: 4,
    name: 'Mangoes',
    description: 'Tropical mangoes with rich, sweet flavor',
    badge: 'TROPICAL',
    gradient: 'linear-gradient(135deg, #ffe0b2 0%, #ffcc80 100%)',
    image: Mongo
  },
  {
    id: 5,
    name: 'Grapes',
    description: 'Fresh grapes bursting with natural sweetness',
    badge: 'FRESH',
    gradient: 'linear-gradient(135deg, #e1bee7 0%, #ce93d8 100%)',
    image: Grapes
  }
];

const Product = () => {
  return (
    <section className="product-section" id="products">
      <div className="product-container">
        <h2 className="product-title">Carefully Selected</h2>
        <p className="product-subtitle">Choose from our premium collection of fresh fruits</p>
        
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card" style={{ background: product.gradient }}>
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
              </div>
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <button className="product-badge">{product.badge}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;
