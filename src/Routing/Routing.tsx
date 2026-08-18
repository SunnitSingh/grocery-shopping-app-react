import { Route, Routes } from "react-router-dom";
import CartPage from "../pages/Cartpage";
import Home from "../pages/Homepage";

function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/cart"
        element={<CartPage />}
      />
    </Routes>
  );
}

export default Routing;