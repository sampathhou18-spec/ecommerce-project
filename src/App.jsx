import React from "react";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router";
import CheckOutPage from "./pages/CheckOutPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" Component={HomePage} />
      <Route path="checkout" element={<CheckOutPage />} />
    </Routes>
  );
};

export default App;
