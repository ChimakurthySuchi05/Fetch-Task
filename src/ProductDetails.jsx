import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  const {
    image,
    title,
    price,
    category,
    description,
    rating,
  } = product;

  return (
    <div className="details-container">

      <img
        src={image}
        alt={title}
        className="details-image"
      />

      <div className="details">

        <h2>{title}</h2>

        <h3 className="details-price">
          Price : ${price}
        </h3>

        <h4>Category : {category}</h4>

        <p>{description}</p>

        <h4>⭐ Rating : {rating.rate}</h4>

        <h4>Reviews : {rating.count}</h4>

        <button
          className="buy-btn"
          onClick={() => alert("Product Purchased Successfully")}
        >
          Confirm Purchase
        </button>

        <button
          className="back-btn"
          onClick={() => navigate("/product")}
        >
          Back to Products
        </button>

      </div>

    </div>
  );
};

export default ProductDetails;