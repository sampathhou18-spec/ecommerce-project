import React from "react";
import HomePage from "./pages/home/HomePage";
import { Routes, Route } from "react-router";
import CheckOutPage from "./pages/checkout/CheckOutPage";
import OrdersPage from "./pages/orders/OrdersPage";
import { useState, useEffect } from "react";
import axios from "axios";

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCartItems = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/cart-items?expand=product",
      );
      setCartItems(res.data);
    } catch (err) {
      console.error("Error fetching cart items:", err);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={<HomePage props={cartItems} fetchCartItems={fetchCartItems} />}
      />
      <Route path="checkout" element={<CheckOutPage props={cartItems} />} />
      <Route path="orders" element={<OrdersPage props={cartItems} />} />
    </Routes>
  );
};

export default App;
