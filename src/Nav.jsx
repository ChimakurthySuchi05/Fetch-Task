import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav>
      <ul
        style={{
          display: "flex",
          gap: "30px",
          listStyle: "none",
          justifyContent: "center",
          padding: "20px",
          backgroundColor: "olive",
        }}
      >
        <li>
          <Link
            to="/"
            style={{ color: "white", textDecoration: "none" }}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/product"
            style={{ color: "white", textDecoration: "none" }}
          >
            Product
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            style={{ color: "white", textDecoration: "none" }}
          >
            Contact Me
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;