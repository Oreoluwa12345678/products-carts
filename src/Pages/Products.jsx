import React, { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

import "./Products.css";

const Products = () => {
  const [product, setProduct] = useState([]);
  useEffect(() => {
    const data = async () => {
      const link = await fetch("https://fakestoreapi.com/products");
      const res = await link.json();
      setProduct(res);
    };
    data();
  }, []);

  const style1 = {
    color: "blue",
  };

  const style2 = {
    color: "purple",
  };

  const style3 = {
    color: "pink",
  };

  return (
    <div className="card-grid">
      {product.map((item) => {
        return (
          <Link to={`/details/${item.id}`} style={{ textDecoration: "none" }}>
            <div className="card" key={item.id}>
              <img src={item.image} alt="" />
              <p className="title">
                {" "}
                Name:{" "}
                <span
                  style={
                    item.category === "women's clothing"
                      ? style3
                      : item.category === "jewelery"
                      ? style2
                      : item.category === "electronics"
                      ? style1
                      : { color: "white" }
                  }
                >
                  {item.title}
                </span>{" "}
              </p>
              <p className="price">
                {" "}
                Price: <span>${item.price}</span>{" "}
              </p>
              <p className="category">
                {" "}
                Category: <span>{item.category}</span>
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Products;
