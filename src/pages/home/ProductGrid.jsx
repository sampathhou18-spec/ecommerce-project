import React from "react";
import { formatMoney } from "../../Utils/money";
import Product from "./Product";

const ProductComponent = ({ products, fetchCartItems }) => {
  return (
    <div className="products-grid">
      {products.map((product) => {
        return (
          <Product
            key={product.id}
            product={product}
            fetchCartItems={fetchCartItems}
          />
        );
      })}
    </div>
  );
};

export default ProductComponent;
