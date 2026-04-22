import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import NavBar from "./Components/NavBar";
import Footer from "./Components/Footer";
import { Box } from "@mui/material";
import Home from "./Pages/Home";
import CustomerContext from "./Context/CustomerContext";
import Cart from "./Pages/Cart";
import Orders from "./Pages/Orders";
import Products from "./Pages/Products";
import ProductDetails from "./Pages/ProductDetails";
import ThankYou from "./Pages/ThankYou";
import Profile from "./Pages/Profile";

export default function CustomerRoutes() {
  const { pathname } = useLocation();
  return (
    <CustomerContext>
      <Box>
        {pathname.toLowerCase() !== "/login" &&
          pathname.toLowerCase() !== "/register" && (
            <Box>
              <NavBar />
            </Box>
          )}

        <Box sx={{ minHeight: "100vh" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/products" element={<Products />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/product-details/:id" element={<ProductDetails />} />
            <Route path="/login" element={<SignIn />} />
            <Route path="/register" element={<SignUp />} />
            <Route path="/order-placed" element={<ThankYou />} />
          </Routes>
        </Box>
        {pathname.toLowerCase() !== "/login" &&
          pathname.toLowerCase() !== "/register" && (
            <Box>
              <Footer />
            </Box>
          )}
      </Box>
    </CustomerContext>
  );
}
