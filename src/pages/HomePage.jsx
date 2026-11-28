import { useState, useEffect } from "react";
import "./HomePage.css";
import HeaderComponent from "../Components/HeaderComponent";
import axios from "axios";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  //   axios.get("http://localhost:3000/api/products").then((res) => {
  //     console.log(res.data);
  //     // setProducts(res.data);
  //   });

  useEffect(() => {
    axios.get("http://localhost:3000/api/products").then((res) => {
      console.log(res.data);
      setProducts(res.data);
    });

    axios.get("http://localhost:3000/api/cart-items").then((res) => {
      console.log(res.data);
      setCartItems(res.data);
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
      <HeaderComponent props={cartItems} />

      <div className="home-page">
        <div className="products-grid">
          {products.map((product) => {
            return (
              <div key={product.id} className="product-container">
                <div className="product-image-container">
                  <img className="product-image" src={product.image} />
                </div>

                <div className="product-name limit-text-to-2-lines">
                  {product.name}
                </div>

                <div className="product-rating-container">
                  <img
                    className="product-rating-stars"
                    src={`images/ratings/rating-${product.rating.stars * 10}.png`}
                  />
                  <div className="product-rating-count link-primary">
                    {product.rating.stars}
                  </div>
                </div>

                <div className="product-price">
                  ${(product.priceCents / 100).toFixed(2)}
                </div>

                <div className="product-quantity-container">
                  <select>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                  </select>
                </div>

                <div className="product-spacer"></div>

                <div className="added-to-cart">
                  <img src="images/icons/checkmark.png" />
                  Added
                </div>

                <button className="add-to-cart-button button-primary">
                  Add to Cart
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default HomePage;
