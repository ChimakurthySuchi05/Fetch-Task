import "./App.css";
import { Routes, Route } from "react-router-dom";

import Nav from "./Nav";

import First from "./Pages/First";
import Second from "./Pages/Second";
import Third from "./Pages/Third";
import ProductDetails from "./ProductDetails";
import UserContext from "./UserContex";
import { useState } from "react";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0)
  const User="This is context Api"
  return (
    <div>
      {/* <Nav /> */}

      {/* <Routes>
        <Route path="/" element={<First />} />
        <Route path="/product" element={<Second />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/contact" element={<Third />} />
      </Routes> */}
      <UserContext.Provider value={User}>
        <Child/>
      </UserContext.Provider>
    </div>
  );
}

export default App;