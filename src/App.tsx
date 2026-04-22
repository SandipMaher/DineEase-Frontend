import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./screens/Home";
import Contact from "./screens/Contact";

import Menu from "./screens/Menu";
import DishDetails from "./screens/DishDetails";
import ARView from "./screens/ARView";
import Cart from "./screens/Cart";
import Checkout from "./screens/Checkout";
import OrderSuccess from "./screens/OrderSuccess";
import Scan from "./screens/Scan";
import OrderWaiting from "./screens/OrderWaiting";

import CustomerReviewPage from "./screens/CustomerReviewPage";  

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Existing */}
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />

{/* QR Flow */}
        <Route path="/scan" element={<Scan />} />
        <Route path="/menu" element={<Menu />} />
        
         {/* ✅ Order flow */}
        <Route path="/order-waiting/:orderId" element={<OrderWaiting />} />

        {/* Customer flow */}
        <Route path="/dish/:dishId" element={<DishDetails />} />
        <Route path="/ar/:dishId" element={<ARView />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success/:orderId" element={<OrderSuccess />} />

        {/* New */}
        <Route path="/review" element={<CustomerReviewPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}