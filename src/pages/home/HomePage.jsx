import { useState, useEffect } from "react";
import "./HomePage.css";
import HeaderComponent from "../../Components/HeaderComponent";
import axios from "axios";
import { formatMoney } from "../../Utils/money";
import ProductComponent from "./ProductGrid";

const HomePage = ({ props, fetchCartItems }) => {
  const [products, setProducts] = useState([]);

  //   axios.get("http://localhost:3000/api/products").then((res) => {
  //     console.log(res.data);
  //     // setProducts(res.data);
  //   });

  useEffect(() => {
    axios.get("http://localhost:3000/api/products").then((res) => {
      console.log(res.data);
      setProducts(res.data);
    });

    // const fetchProducts = async () => {
    //   const res = await axios.get("http://localhost:3000/api/products");
    //   setProducts(res.data);
    // };

    // async function fetchProducts() {
    //   try {
    //     const res = await axios.get("http://localhost:3000/api/products");

    //     if (!res.ok) throw new Error("Failed to fetch products");

    //     //   const data = await res.json();
    //     setProducts(res.data);
    //     console.log(res.data);
    //   } catch (err) {
    //     console.error("Error fetching products:", err);
    //   }
    // }
    // fetchProducts();
  }, []);

  return (
    <>
      <title>Ecommerce Project</title>
      <HeaderComponent props={props} />

      <div className="home-page">
        <ProductComponent products={products} fetchCartItems={fetchCartItems} />
      </div>
    </>
  );
};

export default HomePage;
