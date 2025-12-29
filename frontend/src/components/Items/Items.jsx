import React from "react";
import "./Items.css";

const Items = ({ items, addToCart }) => {
  return (
    <div>
      <h2 className="shop-header">Shop</h2>
      <div className="item-grid">
        {items.map((item) => (
          <div key={item._id} className="item">
            <div className="img-container">
              <img src={item.imageUrl} alt={item.alt} />
            </div>
            <h3>{item.name}</h3>
            <p>{item.purrice} 야옹코인</p>
            <p>{item.description}</p>
            <button className="add-to-cart" onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Items;
