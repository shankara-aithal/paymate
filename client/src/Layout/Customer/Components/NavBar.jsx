import React, { useContext, useEffect, useState } from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Badge,
} from "@mui/material";
import {
  PersonOutline,
  ShoppingCart,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { Customer } from "../Context/CustomerContext";
import AccountMenu from "./AccountMenu";
import logoFinal from "../../../assets/logo_final.png"; 

export default function NavBar() {
  const { user, navigate, setUser, activePath, productsInCart, host } =
    useContext(Customer);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollPosition(window.pageYOffset);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalCartAmount = productsInCart?.reduce(
    (total, item) => total + item?.product?.price * item?.quantity,
    0
  );

  return (
    <AppBar
      color="white"
      elevation={scrollPosition > 150 ? 1 : 0}
      sx={{
        backgroundColor: scrollPosition > 150 ? "#ffffff" : "transparent",
        color: "#000",
        transition: "all 0.9s ease",
        position: scrollPosition > 150 ? "fixed" : "relative",
        top: 0,
        width: "100%",
        zIndex: 1100,
        boxShadow:
          scrollPosition > 150
            ? "0 2px 10px rgba(0,0,0,0.1)"
            : "none",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", p: 2 }}>
        {/* Logo */}
        <Box
          component={Link}
          to={"/"}
          style={{ textDecoration: "none" }}
          display="flex"
          alignItems="center"
        >
          <img
            src={logoFinal}               
            alt="logo"
            style={{ width: 40, height: 40, marginRight: 8 }}
          />
          <Box>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              <span style={{ color: "#000" }}>PAY</span>
              <span style={{ color: "#fbbf24" }}>MATE</span>
            </Typography>
            <Typography
              variant="caption"
              sx={{ letterSpacing: 2, color: "gray" }}
            >
            </Typography>
          </Box>
        </Box>

        {/* Navigation Links */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "50%",
            backgroundColor: "#fff",
            borderRadius: 3,
            px: 2,
            gap: 2,
          }}
        >
          {[
            { title: "Home", path: "/" },
            { title: "Products", path: "/products" },
            ...(user
              ? [
                  { title: "Cart", path: "/cart" },
                  { title: "Orders", path: "/orders" },
                ]
              : []),
          ].map((link, index) => (
            <Typography
              key={index}
              component={Link}
              to={link.path}
              sx={{
                textDecoration: "none",
                color:
                  activePath === link.path ? "#fbbf24" : "grey",
                fontWeight: "bold",
                transition: "0.5s ease",
                "&:hover": { color: "#fbbf24" },
              }}
            >
              {link.title}
            </Typography>
          ))}
        </Box>

        {/* Right Side */}
        <Box display="flex" alignItems="center" gap={2}>
          <IconButton>
            <PersonOutline />
          </IconButton>
          <Box textAlign="right">
            <Typography variant="caption" color="textSecondary">
              For Support?
            </Typography>
            <Typography variant="subtitle1" fontWeight="bold">
              +987-62776829
            </Typography>
          </Box>
          <IconButton component={Link} to={"/cart"}>
            <Badge
              badgeContent={(user && productsInCart?.length) || 0}
              color="warning"
              overlap="rectangular"
            >
              <ShoppingCart />
            </Badge>
          </IconButton>
          <Box>
            <Typography variant="caption" color="textSecondary">
              Your Cart
            </Typography>
            <Typography variant="subtitle1" fontWeight="bold">
              ₹{totalCartAmount || 0}
            </Typography>
          </Box>
        </Box>

        {/* Account / Login */}
        <Box>
          {user ? (
            <AccountMenu
              host={host}
              setUser={setUser}
              navigate={navigate}
              user={user}
            />
          ) : (
            <Button
              component={Link}
              to={"/login"}
              variant="contained"
              color="warning"
            >
              Login
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
