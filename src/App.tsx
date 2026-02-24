import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./screens/Home";
import Contact from "./screens/Contact";

import Menu from "./screens/Menu";
import DishDetails from "./screens/DishDetails";
import ARView from "./screens/ARView";
import Cart from "./screens/Cart";
import Checkout from "./screens/Checkout";
import OrderSuccess from "./screens/OrderSuccess";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Existing */}
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />


        {/* Customer flow */}
        <Route path="/menu" element={<Menu />} />
        <Route path="/dish/:dishId" element={<DishDetails />} />
        <Route path="/ar/:dishId" element={<ARView />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success/:orderId" element={<OrderSuccess />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/menu" replace />} />
      </Routes>
    </BrowserRouter>
  );
}