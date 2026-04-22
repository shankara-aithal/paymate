import React from "react";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./Pages/Dashboard";
import AdminContext from "./Context/AdminContext";
import { Box, CssBaseline, styled } from "@mui/material";
import SideDrawer from "./Components/SideDrawer";
import Customers from "./Pages/Customers";
import Employee from "./Pages/Employee";
import InsertForm from "./Pages/InsertForm";
import Categories from "./Pages/Categories";
import Products from "./Pages/Products";
import ViewOrders from "./Pages/ViewOrders";
import Profile from "./Pages/Profile";
import FeedbackList from "./Pages/Feedbacks";

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

export default function AdminRoutes() {
  return (
    <AdminContext>
      <Box sx={{ display: "flex" }}>
        <CssBaseline />
        <SideDrawer />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <DrawerHeader />
          <Box sx={{ minHeight: "90vh", backgroundColor: "#f3f4f7" }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/employees" element={<Employee />} />
              <Route path="/new-user" element={<InsertForm />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/products" element={<Products />} />
              <Route path="/orders" element={<ViewOrders />} />
              <Route path="/feedbacks" element={<FeedbackList />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </AdminContext>
  );
}
