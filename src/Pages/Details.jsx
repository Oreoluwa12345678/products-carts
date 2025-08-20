import React, { useEffect, useState } from "react";
import "./Detail.css";
import { Link, useParams } from "react-router-dom";

const Details = () => {
  const { prodID } = useParams();

  const [product, setProduct] = useState({});
  useEffect(() => {
    const data = async () => {
      const link = await fetch(`https://fakestoreapi.com/products/${prodID}`);
      const res = await link.json();
      setProduct(res);
    };
    data();
  }, []);

  console.log("product: ", product);
  return (
    <div className="bigger-card">
      <img src={product.image} alt="" />
      <div>
        <h2 className="detail-title">
          Name: <span>{product.title}</span>
        </h2>
        <p className="detail-price">
          Price: $<span>{product.price}</span>{" "}
        </p>
        <p className="detail-description">
          {" "}
          Description: <span>{product.description}</span>{" "}
        </p>
        <p className="detail-category">
          Category: <span>{product.category}</span>{" "}
        </p>
        <Link to={"/"}>
          <button className="detail-btn">Go back</button>
        </Link>
      </div>
    </div>
  );
};

export default Details;
