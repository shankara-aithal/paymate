import InfoIcon from "@mui/icons-material/Info";
import React, { useState } from "react";
import {
  Box,
  Tabs,
  Tab,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Button,
  Badge,
} from "@mui/material";
import { Add, Remove, ShoppingCart, FavoriteBorder } from "@mui/icons-material";

function TabPanel({ value, index, children }) {
  return value === index ? <Box>{children}</Box> : null;
}

export default function ProductList({
  allProducts,
  allCategories,
  host,
  navigate,
}) {
  const [tabIndex, setTabIndex] = useState(0);
  const [quantities, setQuantities] = useState({});

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  const handleQtyChange = (key, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [key]: Math.max((prev[key] || 1) + delta, 1),
    }));
  };

  const renderProductCard = (item, key) => (
    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} md={3} key={key}>
      <Card
        onClick={() => navigate(`/product-details/${item?._id}`)}
        sx={{
          position: "relative",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          borderRadius: 3,
          transition: "0.3s",
          "&:hover": {
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          },
        }}
      >
        <CardMedia
          component="img"
          height="160"
          image={`${host}/uploads/picture/${item?.picture}`}
          alt={item?.title}
          sx={{
            objectFit: "contain",
            mx: "auto",
            pt: 2,
            width: "100%",
            maxHeight: "160px",
          }}
        />
        <CardContent sx={{ px: 2, pb: 2 }}>
          <Typography
            variant="subtitle1"
            fontWeight="bold"
            sx={{ fontFamily: "Poppins, sans-serif", mb: 0.5 }}
          >
            {item?.title?.length > 20
              ? `${item.title.slice(0, 20)}...`
              : item?.title}
          </Typography>
          <Typography variant="caption" color="primary" sx={{ mt: 1 }}>
            {item?.category?.title}
          </Typography>
          <Typography
            variant="h6"
            color="primary"
            sx={{ fontWeight: "bold", mt: 1 }}
          >
            ₹{item?.price}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", mt: 2, gap: 1 }}>
            <Button
              variant="contained"
              size="small"
              endIcon={<InfoIcon />}
              sx={{
                ml: "auto",
                textTransform: "none",
                borderRadius: 2,
                backgroundColor: "black",
              }}
            >
              View Details
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Grid>
  );

  // Filtered products per tab
  const getFilteredProducts = (index) => {
    if (index === 0) return allProducts;
    const selectedCat = allCategories?.[index - 1]?._id;
    return allProducts?.filter((p) => p?.category?._id === selectedCat);
  };

  return (
    <Box sx={{ py: 5, px: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Trending Products
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Tabs
          value={tabIndex}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ mb: 3 }}
        >
          <Tab label="All" />
          {allCategories?.map((cat, index) => (
            <Tab label={cat?.title} key={index} />
          ))}
        </Tabs>
      </Box>

      {/* Render Tab Panels Dynamically */}
      {[0, ...allCategories?.map((_, i) => i + 1)].map((index) => (
        <TabPanel value={tabIndex} index={index} key={index}>
          <Grid container spacing={3}>
            {getFilteredProducts(index).map((item, idx) =>
              renderProductCard(item, `${index}-${idx}`)
            )}
          </Grid>
        </TabPanel>
      ))}
    </Box>
  );
}
