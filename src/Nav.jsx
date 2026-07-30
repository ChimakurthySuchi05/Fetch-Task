import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="navbar">
      <h2>FakeStore</h2>

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/product">Products</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;