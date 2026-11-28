import React from "react";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="checkOut" element={<div>Checkout</div>} />
    </Routes>
  );
};

export default App;
