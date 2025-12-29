import React from "react";
import "./CartPricing.css";

const CartPricing = ({ calculateTotalPrice }) => {
  const total = calculateTotalPrice();

  return (
    <div className="pricing-container">
      <h3>Order Summary</h3>
      <div className="total">
        <h3>Total:</h3>
        <div>{total} 야옹코인</div>
      </div>
      <button className="checkout-btn">Checkout</button>
    </div>
  );
};

export default CartPricing;
