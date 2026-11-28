import React from "react";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router";
import CheckOutPage from "./pages/CheckOutPage";
import OrdersPage from "./pages/OrdersPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" Component={HomePage} />
      <Route path="checkout" element={<CheckOutPage />} />
      <Route path="orders" Component={OrdersPage} />
    </Routes>
  );
};

export default App;
