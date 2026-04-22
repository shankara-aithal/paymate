import thumbBananas from "../../../assets/thumb-bananas.png";
import React from "react";
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  IconButton,
  Input,
  InputAdornment,
  Paper,
} from "@mui/material";
import {
  ShoppingCart,
  FavoriteBorder,
  Add,
  Remove,
  Star,
} from "@mui/icons-material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const products = [
  {
    id: 1,
    title: "Sunstar Fresh Melon Juice",
    img: thumbBananas,
    unit: "1 Unit",
    rating: 4.5,
    price: 18.0,
    discount: "-15%",
  },
  {
    id: 1,
    title: "Sunstar Fresh Melon Juice",
    img: thumbBananas,
    unit: "1 Unit",
    rating: 4.5,
    price: 18.0,
    discount: "-15%",
  },
  {
    id: 1,
    title: "Sunstar Fresh Melon Juice",
    img: thumbBananas,
    unit: "1 Unit",
    rating: 4.5,
    price: 18.0,
    discount: "-15%",
  },
  {
    id: 1,
    title: "Sunstar Fresh Melon Juice",
    img: thumbBananas,
    unit: "1 Unit",
    rating: 4.5,
    price: 18.0,
    discount: "-15%",
  },
  // Add more products if needed
];

const LatestProducts = ({ allProducts, host }) => {
  return (
    <Box py={5} sx={{ overflow: "hidden" }}>
      <Container maxWidth="xl">
        {/* Section Header */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          mb={5}
        >
          <Typography variant="h4" fontWeight="bold">
            Best Selling Products
          </Typography>
        </Box>

        {/* Products Carousel */}
        <Swiper
          style={{
            paddingTop: "20px",
            paddingBottom: "20px",
            paddingRight: "5px",
            paddingLeft: "5px",
          }}
          spaceBetween={30}
          slidesPerView={4}
          breakpoints={{
            0: { slidesPerView: 1.2 },
            600: { slidesPerView: 2 },
            960: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
          {allProducts?.map((product, index) => (
            <SwiperSlide key={index}>
              <Paper
                elevation={3}
                sx={{
                  position: "relative",
                  border: "1px solid #eee",
                  borderRadius: 2,
                  p: 2,
                  backgroundColor: "#fff",
                }}
              >
                {/* Product Image */}
                <Box component="a" href="#" sx={{ display: "block", mb: 2 }}>
                  <Box
                    component="img"
                    image={`${host}/uploads/picture/${product?.picture}`}
                    alt={product?.title}
                    sx={{ width: "100%", maxHeight: 160, objectFit: "contain" }}
                  />
                </Box>
                {/* Product Details */}
                <Typography variant="subtitle1" fontWeight="bold">
                  {product?.title}
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  ₹{product?.price}/{product?.unitOfMeasure}
                </Typography>
                {/* Quantity & Cart */}
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mt={2}
                >
                  <Button
                    variant="text"
                    size="small"
                    startIcon={<ShoppingCart />}
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    Add to Cart
                  </Button>
                </Box>
              </Paper>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
};

export default LatestProducts;
