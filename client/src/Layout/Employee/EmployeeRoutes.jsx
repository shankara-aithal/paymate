import React from "react";
import { Route, Routes } from "react-router-dom";
import { Box, CssBaseline, styled } from "@mui/material";
import SideDrawer from "./Components/SideDrawer";
import EmployeeContext from "./Context/EmployeeContext";
import Dashboard from "./Pages/Dashboard";
import Customers from "./Pages/Customers";
import InsertForm from "./Pages/InsertForm";
import Categories from "./Pages/Categories";
import Products from "./Pages/Products";
import ViewOrders from "./Pages/ViewOrders";
import Profile from "./Pages/Profile";

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

export default function AdminRoutes() {
  return (
    <EmployeeContext>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />
        <SideDrawer />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <DrawerHeader />
          <Box sx={{ minHeight: "90vh", backgroundColor: "#f3f4f7" }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/new-user" element={<InsertForm />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/products" element={<Products />} />
              <Route path="/orders" element={<ViewOrders />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </EmployeeContext>
  );
}
