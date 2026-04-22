import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Grid,
  Card,
  CardContent,
  Typography,
  CardMedia,
  Button,
  Chip,
  CircularProgress,
  useTheme,
  Paper,
  Divider,
  CardActions,
  Tooltip,
  IconButton,
  Stack,
} from "@mui/material";
import PageBanner from "../Components/PageBanner";
import { useContext } from "react";
import { Customer } from "../Context/CustomerContext";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InfoIcon from "@mui/icons-material/Info";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import noData from "../../../assets/no-product.png";
export default function Products() {
  const theme = useTheme();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const {
    ViewProducts,
    allProducts,
    allCategories,
    host,
    navigate,
    addToCart,
  } = useContext(Customer);

  // Simulate API call
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      ViewProducts();
      setLoading(false);
    }, 2000); // 2 second loader
  }, []);

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product?.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product?.category?._id === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Helper function to format price
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
    }).format(price);
  };

  return (
    <Box sx={{ backgroundColor: theme.palette.background.default }}>
      <PageBanner firstLink="/" firstTitle="Home" mainTitle="Products" />

      {/* Filters with enhanced styling */}
      <Paper
        elevation={0}
        sx={{
          my: 4,
          mx: { xs: 2, md: 4 },
          p: 3,
          borderRadius: 2,
          backgroundColor: theme.palette.background.paper,
        }}
      >
        <Typography variant="h6" mb={2} fontWeight={500}>
          Filter Products
        </Typography>
        <Box display="flex" flexDirection={{ xs: "column", sm: "row" }} gap={2}>
          <TextField
            label="Search Products"
            variant="outlined"
            fullWidth
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              sx: { borderRadius: 2 },
            }}
          />
          <TextField
            select
            label="Category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            variant="outlined"
            sx={{ minWidth: 200, borderRadius: 2 }}
            InputProps={{
              sx: { borderRadius: 2 },
            }}
          >
            <MenuItem value={"All"}>All</MenuItem>
            {allCategories.map((cat, index) => (
              <MenuItem key={index} value={cat?._id}>
                {cat?.title}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Paper>

      {/* Loader */}
      {loading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="400px"
        >
          <CircularProgress size={60} />
        </Box>
      ) : filteredProducts.length > 0 ? (
        <Box px={{ xs: 2, md: 4 }} pb={6}>
          <Grid container spacing={3}>
            {filteredProducts.map((product, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                <Card
                  onClick={() => navigate(`/product-details/${product?._id}`)}
                  sx={{
                    height: "100%",
                    borderRadius: 3,
                    overflow: "hidden",
                    boxShadow: 3,
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: 6,
                    },
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    cursor: "pointer",
                  }}
                >
                  {/* Price Badge */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      zIndex: 1,
                      backgroundColor: "#fbbf24",
                      color: "#fff",
                      borderRadius: "16px",
                      padding: "6px 12px",
                      fontWeight: "bold",
                      boxShadow: 2,
                    }}
                  >
                    {formatPrice(product?.price || 0)}
                  </Box>

                  <CardMedia
                    component="img"
                    height="240"
                    image={`${host}/uploads/picture/${product?.picture}`}
                    alt={product?.title}
                    sx={{
                      transition: "transform 0.3s ease",
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  />

                  <CardContent sx={{ flexGrow: 1, pt: 2 }}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      mb={1}
                    >
                      <Typography variant="h6" fontWeight={600}>
                        {product?.title.length > 20
                          ? `${product.title.slice(0, 20)}...`
                          : product.title}
                      </Typography>

                      <Chip
                        label={product?.category?.title}
                        size="small"
                        // color="primary"
                        sx={{ color: "#fbbf24", borderColor: "#fbbf24" }}
                        variant="outlined"
                      />
                    </Stack>

                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      mt={1}
                    >
                      <LocalOfferIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        {product?.unitOfMeasure || "Per Item"}
                      </Typography>
                    </Stack>

                    {/* <Typography
                      variant="body2"
                      color="text.secondary"
                      mt={1}
                      mb={2}
                    >
                      {product?.description?.length > 60
                        ? `${product.description.slice(0, 60)}...`
                        : product.description || "No description available"}
                    </Typography> */}
                  </CardContent>

                  <Divider />

                  <CardActions sx={{ justifyContent: "space-between", p: 2 }}>
                    <Button
                      variant="contained"
                      endIcon={<InfoIcon />}
                      onClick={() =>
                        navigate(`/product-details/${product?._id}`)
                      }
                      sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        boxShadow: 1,
                        backgroundColor: "#fbbf24",
                        "&:hover": {
                          backgroundColor: theme.palette.warning.light,
                        },
                      }}
                    >
                      Details
                    </Button>

                    <Tooltip title="Add to cart">
                      <IconButton
                        onClick={() => addToCart(product?._id)}
                        color="primary"
                        sx={{
                          backgroundColor: "#fbbf24",
                          color: theme.palette.primary.contrastText,
                          "&:hover": {
                            backgroundColor: theme.palette.warning.light,
                          },
                        }}
                      >
                        <ShoppingCartIcon />
                      </IconButton>
                    </Tooltip>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : (
        <Box
          py={10}
          sx={{
            backgroundColor: theme.palette.background.paper,
            borderRadius: 2,
            mx: 4,
            my: 4,
            boxShadow: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <img
            src={noData}
            alt="No Products"
            style={{ width: "180px", opacity: 0.6 }}
          />
          {/* <Typography variant="h6" mt={2} color="text.secondary">
            No products found.
          </Typography> */}
          <Button
            variant="outlined"
            sx={{ mt: 2, borderRadius: 2 }}
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
            }}
          >
            Clear Filters
          </Button>
        </Box>
      )}
    </Box>
  );
}
