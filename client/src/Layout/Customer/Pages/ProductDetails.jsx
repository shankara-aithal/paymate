import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Divider,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
  Paper,
  Rating,
  TextField,
  IconButton,
  Breadcrumbs,
  Link,
  Stack,
  Skeleton,
  Tooltip,
  Alert,
  Snackbar,
  useTheme,
  Tabs,
  Tab,
} from "@mui/material";
import PageBanner from "../Components/PageBanner";
import { useContext } from "react";
import { Customer } from "../Context/CustomerContext";

// Icons
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import InfoIcon from "@mui/icons-material/Info";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShareIcon from "@mui/icons-material/Share";

export default function ProductDetails() {
  const theme = useTheme();
  const { id } = useParams(); // Get product ID from URL
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // Get context
  const {
    host,
    ViewSingleProduct,
    otherProducts,
    singleProduct,
    navigate,
    user,
    addToCart,
  } = useContext(Customer);

  // Fetch product details
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      ViewSingleProduct(id);
      setLoading(false);
    }, 1500);
  }, [id]);

  // Handle quantity changes
  const handleIncreaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  // Handle add to cart
  const handleAddToCart = () => {
    // Add to cart logic would go here
    // setSnackbarOpen(true);
    addToCart(id);
  };

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Format price
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "INR",
    }).format(price || 0);
  };
  // console.log(otherProducts);
  return (
    <Box sx={{ backgroundColor: theme.palette.background.default, pb: 8 }}>
      <PageBanner firstLink="/" firstTitle="Home" mainTitle="Product Details" />

      <Container maxWidth="xl" sx={{ mt: 4 }}>
        {loading ? (
          <ProductDetailsSkeleton />
        ) : singleProduct ? (
          <>
            {/* Product Main Section */}
            <Paper
              elevation={2}
              sx={{
                p: { xs: 2, md: 4 },
                borderRadius: 3,
                overflow: "hidden",
                mb: 6,
              }}
            >
              <Grid container spacing={4}>
                {/* Product Image */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      borderRadius: 2,
                      overflow: "hidden",
                      position: "relative",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#f5f5f5",
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={`${host}/uploads/picture/${singleProduct?.picture}`}
                      alt={singleProduct?.title}
                      sx={{
                        objectFit: "contain",
                        height: "100%",
                        width: "100%",
                        maxHeight: 500,
                      }}
                    />
                    {/* {singleProduct?.inStock && (
                    )} */}
                    <Chip
                      label="In Stock"
                      color="success"
                      icon={<CheckCircleIcon />}
                      sx={{
                        position: "absolute",
                        top: 16,
                        left: 16,
                        fontWeight: "medium",
                      }}
                    />
                  </Paper>
                </Grid>

                {/* Product Details */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box>
                      <Chip
                        label={singleProduct?.category?.title}
                        size="small"
                        // color="primary"
                        variant="outlined"
                        sx={{
                          mb: 1,
                          color: "#fbbf24",
                          borderColor: "#fbbf24",
                        }}
                      />

                      <Typography variant="h4" fontWeight={600} gutterBottom>
                        {singleProduct?.title}
                      </Typography>

                      <Box display="flex" alignItems="center" mb={1}>
                        <Rating value={4.5} precision={0.5} readOnly />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          ml={1}
                        >
                          (24 reviews)
                        </Typography>
                      </Box>

                      <Typography
                        variant="h5"
                        // color="primary"
                        fontWeight={700}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          mt: 1,
                          // color: "#fbbf24",
                        }}
                      >
                        {formatPrice(singleProduct?.price)}
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ ml: 1, display: "flex", alignItems: "center" }}
                        >
                          <LocalOfferIcon fontSize="small" sx={{ mr: 0.5 }} />
                          {singleProduct?.unitOfMeasure || "Per Item"}
                        </Typography>
                      </Typography>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="body1" paragraph>
                      {singleProduct?.description ||
                        "No description available."}
                    </Typography>

                    <Box sx={{ mt: "auto" }}>
                      {/* Action Buttons */}
                      <Stack direction="row" spacing={2}>
                        <Button
                          variant="contained"
                          size="large"
                          startIcon={<ShoppingCartIcon />}
                          onClick={handleAddToCart}
                          sx={{
                            borderRadius: 2,
                            py: 1.5,
                            flex: 2,
                            boxShadow: 2,
                            textTransform: "none",
                            fontWeight: 600,
                            backgroundColor: "#fbbf24",
                          }}
                        >
                          Add to Cart
                        </Button>
                      </Stack>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Paper>

            {/* Product Info Tabs */}
            <Paper
              elevation={2}
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                mb: 6,
              }}
            >
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
                sx={{
                  borderBottom: 1,
                  borderColor: "divider",
                  backgroundColor: theme.palette.background.paper,
                }}
              >
                <Tab label="Description" />
                {/* <Tab label="Reviews" /> */}
              </Tabs>

              <Box p={3}>
                {activeTab === 0 && (
                  <Typography variant="body1">
                    {singleProduct?.description ||
                      "No detailed description available for this product."}
                  </Typography>
                )}

                {activeTab === 1 && (
                  <Box>
                    <Typography variant="body1" gutterBottom>
                      This product has 24 reviews with an average rating of
                      4.5/5
                    </Typography>
                    <Button
                      variant="outlined"
                      sx={{ mt: 2, borderRadius: 2, textTransform: "none" }}
                    >
                      Read All Reviews
                    </Button>
                  </Box>
                )}
              </Box>
            </Paper>

            {/* Related Products */}
            <Box mb={2}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Related Products
              </Typography>
              <Divider />
            </Box>

            <Grid container spacing={1}>
              {otherProducts.length > 0 ? (
                otherProducts.map((product, index) => (
                  <Grid key={index}>
                    <Card
                      onClick={() =>
                        navigate(`/product-details/${product?._id}`)
                      }
                      sx={{
                        height: "100%",
                        borderRadius: 3,
                        overflow: "hidden",
                        boxShadow: 2,
                        transition: "transform 0.3s ease, box-shadow 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-6px)",
                          boxShadow: 6,
                        },
                        display: "flex",
                        flexDirection: "column",
                        width: "280px",
                        cursor: "pointer",
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="220"
                        image={`${host}/uploads/picture/${product?.picture}`}
                        alt={product?.title}
                      />

                      <CardContent sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" fontWeight={600} gutterBottom>
                          {product?.title?.length > 20
                            ? `${product?.title?.slice(0, 20)}...`
                            : product?.title}
                        </Typography>

                        <Typography
                          variant="h6"
                          // color="warning"
                          sx={{ color: "#fbbf24" }}
                          fontWeight={600}
                        >
                          {formatPrice(product?.price)}
                        </Typography>
                      </CardContent>

                      <CardActions
                        sx={{ justifyContent: "space-between", p: 2 }}
                      >
                        <Button
                          onClick={() => {
                            navigate(`/product-details/${product?._id}`);
                          }}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderRadius: 2,
                            textTransform: "none",
                            color: "#fbbf24",
                            borderColor: "#fbbf24",
                          }}
                        >
                          View Details
                        </Button>

                        <IconButton
                          color="primary"
                          sx={{
                            backgroundColor: "#fbbf24",
                            color: theme.palette.primary.contrastText,
                            "&:hover": {
                              backgroundColor: theme.palette.warning.main,
                            },
                          }}
                          onClick={() => addToCart(product?._id)}
                        >
                          <ShoppingCartIcon fontSize="small" />
                        </IconButton>
                      </CardActions>
                    </Card>
                  </Grid>
                ))
              ) : (
                <Grid item xs={12}>
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    textAlign="center"
                  >
                    No related products found.
                  </Typography>
                </Grid>
              )}
            </Grid>
          </>
        ) : (
          <Alert severity="error" sx={{ mt: 4 }}>
            Product not found or has been removed.
          </Alert>
        )}
      </Container>

      {/* Success Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Product added to cart successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}

// Loading skeleton for product details
function ProductDetailsSkeleton() {
  return (
    <Paper elevation={2} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3, mb: 6 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Skeleton
            variant="rectangular"
            width="100%"
            height={400}
            sx={{ borderRadius: 2 }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Skeleton variant="text" width={800} height={500} sx={{ mb: 1 }} />
          <Skeleton variant="text" width="70%" height={60} sx={{ mb: 1 }} />
          <Skeleton variant="text" width={120} height={24} sx={{ mb: 2 }} />
          <Skeleton variant="text" width={150} height={40} sx={{ mb: 2 }} />
          <Skeleton variant="text" width="100%" height={20} sx={{ mb: 1 }} />
          <Skeleton variant="text" width="100%" height={20} sx={{ mb: 1 }} />
          <Skeleton variant="text" width="80%" height={20} sx={{ mb: 3 }} />
          <Skeleton variant="text" width={180} height={20} sx={{ mb: 3 }} />
          <Skeleton
            variant="rectangular"
            width="100%"
            height={50}
            sx={{ borderRadius: 2 }}
          />
        </Grid>
      </Grid>
    </Paper>
  );
}
