import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  IconButton,
  Button,
  TextField,
  Card,
  CardMedia,
  CardContent,
  Divider,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import PageBanner from "../Components/PageBanner";
import { useContext } from "react";
import { Customer } from "../Context/CustomerContext";
import { useEffect } from "react";
import emptyCart from "../../../assets/empty-cart.webp";
import { Link } from "react-router-dom";
import Checkout from "../Components/CheckOut";

export default function Cart() {
  const {
    host,
    user,
    navigate,
    productsInCart,
    addToCart,
    removeFromCart,
    ViewCart,
  } = useContext(Customer);
  useEffect(() => {
    ViewCart();
  }, []);
  // Handle quantity change
  const handleQuantityChange = (id, newQuantity) => {
    addToCart(id, newQuantity);
    // setCartItems((prev) =>
    //   prev.map((item) =>
    //     item?.id === id
    //       ? { ...item, quantity: newQuantity < 1 ? 1 : newQuantity }
    //       : item
    //   )
    // );
  };

  // Remove item
  const handleRemove = (id) => {
    removeFromCart(id);
  };

  // Cart calculations
  const subtotal = productsInCart?.reduce(
    (total, item) => total + item?.product?.price * item?.quantity,
    0
  );

  return (
    <Box>
      <PageBanner firstLink="/" firstTitle="Home" mainTitle="Cart" />

      {productsInCart?.length === 0 ? (
        <Box textAlign="center" mt={10}>
          <img
            src={emptyCart}
            alt="Empty Cart"
            style={{ width: 180, opacity: 0.6 }}
          />
          <Typography variant="h6" mt={2} color="text.secondary">
            Your cart is empty.
          </Typography>
          <Button component={Link} to={"/products"}>
            Browse products
          </Button>
        </Box>
      ) : (
        <Grid container spacing={4} p={3}>
          {/* Cart Items */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h5" fontWeight={600} gutterBottom>
              Shopping Cart
            </Typography>
            {productsInCart?.map((item) => (
              <Card
                key={item?._id}
                sx={{
                  display: "flex",
                  mb: 2,
                  boxShadow: 2,
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <CardMedia
                  component="img"
                  sx={{ width: 150 }}
                  image={`${host}/uploads/picture/${item?.product?.picture}`}
                  alt={item?.title}
                />
                <CardContent sx={{ flex: 1 }}>
                  <Typography variant="h6">{item?.product?.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Price: ₹{item?.product?.price}
                  </Typography>

                  <Box
                    mt={2}
                    display="flex"
                    alignItems="center"
                    justifyContent={"space-between"}
                    gap={2}
                  >
                    <TextField
                      type="number"
                      size="small"
                      label="Qty"
                      value={item?.quantity}
                      onChange={(e) =>
                        handleQuantityChange(
                          item?.product?._id,
                          parseInt(e.target.value)
                        )
                      }
                      sx={{ width: 100 }}
                    />
                    <IconButton
                      color="error"
                      onClick={() => handleRemove(item?._id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Grid>

          {/* Cart Summary */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              p={3}
              border="1px solid #ddd"
              borderRadius={2}
              boxShadow={2}
              position="sticky"
              marginTop={5}
            >
              <Typography variant="h6" fontWeight={600}>
                Order Summary
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Subtotal</Typography>
                <Typography>₹{subtotal.toFixed(2)}</Typography>
              </Box>

              <Divider sx={{ my: 2 }} />
              <Box
                display="flex"
                justifyContent="space-between"
                fontWeight="bold"
              >
                <Typography>Total</Typography>
                <Typography>₹{subtotal.toFixed(2)}</Typography>
              </Box>
              {/* <Button
                variant="contained"
                fullWidth
                sx={{ mt: 3 }}
                disabled={productsInCart?.length === 0}
              >
                Proceed to Checkout
              </Button> */}
              <Checkout host={host} productsInCart={productsInCart} />
            </Box>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
