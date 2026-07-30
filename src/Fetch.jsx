import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Fetch = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch products.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;
  }

  return (
    <div className="new">
      {products.map((product) => {
        const { id, title, price, image, category } = product;

        return (
          <div className="card" key={id}>
            <img
              src={image}
              alt={title}
              className="image"
            />

            <h3 className="title">{title}</h3>

            <h2 className="price">${price}</h2>

            <p className="category">{category}</p>

            <button
              className="buy-btn"
              onClick={() => navigate(`/product/${id}`)}
            >
              Buy
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Fetch;