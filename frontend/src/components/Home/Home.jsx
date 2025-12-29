import React from "react";
import Items from "../Items/Items";
import "./Home.css";

const Home = ({ items, addToCart }) => {
  return (
    <div>
      <Items items={items} addToCart={addToCart} />
    </div>
  );
};

export default Home;
