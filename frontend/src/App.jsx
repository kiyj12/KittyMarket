import { useEffect, useState } from "react";
import Home from "./components/Home/Home";
import Cart from "./components/Cart/Cart";
import Navbar from "./components/Navbar/Navbar";
import useItems from "./hooks/useItems";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import "./App.css";

function App() {
  const items = useItems();
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    if (cart.some((cartItem) => cartItem._id === item._id)) {
      alert("Item is already in your cart");
    } else {
      alert("Item added to cart");
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== itemId));
  };

  const calculateTotalPrice = () => {
    return cart.reduce(
      (total, item) => total + (item.purrice || 0) * (item.qty || 1),
      0
    );
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === itemId ? { ...item, qty: newQuantity } : item
      )
    );
  };

  return (
    <>
      <BrowserRouter>
        <Navbar cartItems={cart} />
        <Routes>
          <Route
            path="/"
            element={<Home items={items} addToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                calculateTotalPrice={calculateTotalPrice}
                handleQuantityChange={handleQuantityChange}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
