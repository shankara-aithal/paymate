import RateReviewIcon from "@mui/icons-material/RateReview";
import {
  Box,
  Typography,
  Container,
  Grid,
  Paper,
  Chip,
  Button,
  CircularProgress,
  Divider,
  Tabs,
  Tab,
  Avatar,
  Badge,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  LinearProgress,
  Rating,
} from "@mui/material";
import React, { useState, useEffect, useContext } from "react";
import PageBanner from "../Components/PageBanner";
import noOrders from "../../../assets/no-orders.jpg";
import {
  LocalShipping,
  CheckCircle,
  PendingActions,
  Cancel,
  KeyboardArrowDown,
  KeyboardArrowUp,
  ShoppingBag,
  Schedule,
  LocationOn,
  CreditCard,
  ReceiptLong,
  Phone,
  Person,
  PlaylistAddCheck,
  Note,
} from "@mui/icons-material";
import { Customer } from "../Context/CustomerContext";
import { Link } from "react-router-dom";
import CancelOrder from "../Components/CancelOrder";
import Invoice from "../Components/Invoice";
import Feedback from "../Components/Feedback";

export default function Orders() {
  const { orderedProducts, getUserOrders, loading } = useContext(Customer);
  const [tabValue, setTabValue] = useState(0);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Status configurations with enhanced visual representation
  const statusMap = {
    Placed: {
      color: "warning",
      icon: <PendingActions />,
      text: "Placed",
      bgColor: "#FFF8E1",
      progress: 25,
    },
    Confirmed: {
      color: "info",
      icon: <LocalShipping />,
      text: "Confirmed",
      bgColor: "#E3F2FD",
      progress: 50,
    },
    Delivered: {
      color: "success",
      icon: <CheckCircle />,
      text: "Delivered",
      bgColor: "#E8F5E9",
      progress: 100,
    },
    Cancelled: {
      color: "error",
      icon: <Cancel />,
      text: "Cancelled",
      bgColor: "#FFEBEE",
      progress: 0,
    },
  };

  useEffect(() => {
    getUserOrders();
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const toggleOrderDetails = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const filteredOrders = orderedProducts.filter((order) => {
    if (tabValue === 0) return true;
    if (tabValue === 1) return order?.status === "Placed";
    if (tabValue === 2) return order?.status === "Confirmed";
    if (tabValue === 3) return order?.status === "Delivered";
    if (tabValue === 4) return order?.status === "Cancelled";
    return false;
  });

  // Function to calculate total price
  const calculateTotal = (products) => {
    return (
      products?.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ) || 0
    );
  };

  // Function to format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <Box sx={{ bgcolor: "#f8f9fa", minHeight: "100vh" }}>
      <PageBanner firstLink={"/"} firstTitle={"Home"} mainTitle={"My Orders"} />

      <Container maxWidth="xl" sx={{ py: 6 }}>
        {/* Header Card */}
        <Card
          elevation={2}
          sx={{
            mb: 4,
            borderRadius: 2,
            background: "linear-gradient(120deg, #fbbf24, #ed6c02)",
            color: "white",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              right: -20,
              top: -20,
              opacity: 0.2,
              transform: "rotate(15deg)",
            }}
          >
            <ShoppingBag sx={{ fontSize: 180 }} />
          </Box>
          <CardContent sx={{ p: 4 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, md: 7 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                  Your Order History
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9 }} paragraph>
                  Track, manage and review all your purchases in one place
                </Typography>
                <Button
                  variant="contained"
                  component={Link}
                  to="/products"
                  sx={{
                    mt: 1,
                    bgcolor: "rgba(255,255,255,0.15)",
                    color: "white",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.25)" },
                  }}
                >
                  Continue Shopping
                </Button>
              </Grid>
              <Grid
                size={{ xs: 12, md: 5 }}
                sx={{
                  display: { xs: "none", md: "flex" },
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                    width: "100%",
                    justifyContent: "space-evenly",
                  }}
                >
                  <Box sx={{ textAlign: "center" }}>
                    <Avatar
                      sx={{
                        bgcolor: "rgba(255,255,255,0.15)",
                        height: 60,
                        width: 60,
                        mb: 1,
                        mx: "auto",
                      }}
                    >
                      <ShoppingBag sx={{ fontSize: 30 }} />
                    </Avatar>
                    <Typography variant="h6">
                      {orderedProducts.length}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Total Orders
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: "center" }}>
                    <Avatar
                      sx={{
                        bgcolor: "rgba(255,255,255,0.15)",
                        height: 60,
                        width: 60,
                        mb: 1,
                        mx: "auto",
                      }}
                    >
                      <PlaylistAddCheck sx={{ fontSize: 30 }} />
                    </Avatar>
                    <Typography variant="h6">
                      {
                        orderedProducts.filter(
                          (order) => order?.status === "Delivered"
                        ).length
                      }
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Delivered
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Card elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
          {/* Tabs with improved styling */}
          <Box sx={{ bgcolor: theme.palette.background.paper }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                "& .MuiTabs-indicator": {
                  height: 3,
                  borderRadius: "3px 3px 0 0",
                },
                "& .MuiTab-root": {
                  minHeight: 64,
                  fontWeight: 600,
                  px: 3,
                  transition: "all 0.2s",
                  "&:hover": {
                    color: theme.palette.primary.main,
                    bgcolor: theme.palette.action.hover,
                  },
                },
              }}
            >
              <Tab
                icon={
                  <Badge
                    badgeContent={orderedProducts.length}
                    color="primary"
                    sx={{ "& .MuiBadge-badge": { right: -15 } }}
                  >
                    All
                  </Badge>
                }
                iconPosition="end"
              />
              <Tab
                icon={
                  <Badge
                    badgeContent={
                      orderedProducts.filter((o) => o?.status === "Placed")
                        .length
                    }
                    color="warning"
                    sx={{ "& .MuiBadge-badge": { right: -15 } }}
                  >
                    Placed
                  </Badge>
                }
                iconPosition="end"
              />
              <Tab
                icon={
                  <Badge
                    badgeContent={
                      orderedProducts.filter((o) => o?.status === "Confirmed")
                        .length
                    }
                    color="info"
                    sx={{ "& .MuiBadge-badge": { right: -15 } }}
                  >
                    Confirmed
                  </Badge>
                }
                iconPosition="end"
              />
              <Tab
                icon={
                  <Badge
                    badgeContent={
                      orderedProducts.filter((o) => o?.status === "Delivered")
                        .length
                    }
                    color="success"
                    sx={{ "& .MuiBadge-badge": { right: -15 } }}
                  >
                    Delivered
                  </Badge>
                }
                iconPosition="end"
              />
              <Tab
                icon={
                  <Badge
                    badgeContent={
                      orderedProducts.filter((o) => o?.status === "Cancelled")
                        .length
                    }
                    color="error"
                    sx={{ "& .MuiBadge-badge": { right: -15 } }}
                  >
                    Cancelled
                  </Badge>
                }
                iconPosition="end"
              />
            </Tabs>
          </Box>

          {/* Loading state */}
          {loading ? (
            <Box sx={{ p: 8, textAlign: "center" }}>
              <CircularProgress size={60} thickness={4} />
              <Typography variant="h6" sx={{ mt: 3 }}>
                Loading your orders...
              </Typography>
            </Box>
          ) : filteredOrders.length === 0 ? (
            /* Empty state with improved styling */
            <Box sx={{ p: { xs: 4, md: 8 }, textAlign: "center" }}>
              <img
                src={noOrders}
                alt="No Orders"
                style={{
                  height: 240,
                  marginBottom: 24,
                  // filter: "drop-shadow(0px 4px 8px rgba(0,0,0,0.1))",
                }}
              />
              <Typography variant="h5" gutterBottom fontWeight="bold">
                No Orders Found
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                paragraph
                sx={{ maxWidth: 500, mx: "auto", mb: 4 }}
              >
                You haven't placed any orders yet or no orders match your
                selected filter. Start shopping to see your orders here!
              </Typography>
              <Button
                variant="contained"
                component={Link}
                to={"/products"}
                size="large"
                startIcon={<ShoppingBag />}
                sx={{ px: 4, py: 1, borderRadius: 2 }}
              >
                Browse Products
              </Button>
            </Box>
          ) : (
            /* Order list with enhanced styling */
            <Box sx={{ p: { xs: 2, md: 3 } }}>
              {filteredOrders.map((order) => (
                <Card
                  key={order?._id}
                  elevation={1}
                  sx={{
                    mt: 2,
                    borderRadius: 2,
                    transition: "transform 0.2s, box-shadow 0.2s",
                    "&:hover": {
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.10)",
                    },
                    overflow: "hidden",
                  }}
                >
                  {/* Status Progress Bar */}
                  <LinearProgress
                    variant="determinate"
                    value={statusMap[order?.status]?.progress || 0}
                    sx={{
                      height: 4,
                      "& .MuiLinearProgress-bar": {
                        bgcolor: `${statusMap[order?.status]?.color}.main`,
                      },
                    }}
                  />

                  <Box sx={{ p: 3 }}>
                    {/* Order Header */}
                    <Grid container spacing={2} alignItems="center">
                      <Grid size={{ xs: 12, sm: 3 }}>
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <Avatar
                            sx={{
                              bgcolor:
                                statusMap[order?.status]?.bgColor || "#E0E0E0",
                              color: `${statusMap[order?.status]?.color}.main`,
                              mr: 2,
                            }}
                          >
                            {statusMap[order?.status]?.icon}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              ORDER ID
                            </Typography>
                            <Typography
                              variant="subtitle1"
                              fontWeight="bold"
                              sx={{ letterSpacing: 0.5 }}
                            >
                              #{order?._id?.slice(-6).toUpperCase()}
                            </Typography>
                            {order?.rating && (
                              <Box>
                                <Rating
                                  size="small"
                                  readOnly
                                  precision={0.5}
                                  value={order?.rating}
                                />
                              </Box>
                            )}
                          </Box>
                        </Box>
                      </Grid>

                      <Grid size={{ xs: 6, sm: 2 }}>
                        <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                          <Schedule
                            fontSize="small"
                            color="action"
                            sx={{ mt: 0.5, mr: 1 }}
                          />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              DATE
                            </Typography>
                            <Typography variant="body2" fontWeight="medium">
                              {formatDate(order?.createdAt)}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid size={{ xs: 6, sm: 2 }}>
                        <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                          <ShoppingBag
                            fontSize="small"
                            color="action"
                            sx={{ mt: 0.5, mr: 1 }}
                          />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              ITEMS
                            </Typography>
                            <Typography variant="body2" fontWeight="medium">
                              {order?.products?.reduce(
                                (total, item) => total + item.quantity,
                                0
                              )}{" "}
                              {order?.products?.reduce(
                                (total, item) => total + item.quantity,
                                0
                              ) === 1
                                ? "item"
                                : "items"}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid size={{ xs: 6, sm: 1 }}>
                        <Box sx={{ display: "flex", alignItems: "flex-start" }}>
                          <CreditCard
                            fontSize="small"
                            color="action"
                            sx={{ mt: 0.5, mr: 1 }}
                          />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              TOTAL
                            </Typography>
                            <Typography variant="body2" fontWeight="bold">
                              ₹
                              {calculateTotal(order?.products).toLocaleString()}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid
                        size={{ xs: 6, sm: 4 }}
                        sx={{
                          display: "flex",
                          justifyContent: { xs: "flex-start", sm: "flex-end" },
                          gap: 1,
                        }}
                      >
                        {order?.status == "Delivered" && !order?.rating && (
                          <Feedback order={order} />
                        )}
                        {order?.status == "Delivered" && (
                          <Invoice order={order} />
                        )}
                        <Button
                          variant={
                            expandedOrder === order?._id
                              ? "contained"
                              : "outlined"
                          }
                          size="medium"
                          onClick={() => toggleOrderDetails(order?._id)}
                          endIcon={
                            expandedOrder === order?._id ? (
                              <KeyboardArrowUp />
                            ) : (
                              <KeyboardArrowDown />
                            )
                          }
                          sx={{
                            borderRadius: 6,
                            px: 2,
                          }}
                        >
                          {expandedOrder === order?._id
                            ? "Hide Details"
                            : "View Details"}
                        </Button>
                      </Grid>
                    </Grid>

                    {/* Expanded Details Section */}
                    {expandedOrder === order?._id && (
                      <Box sx={{ mt: 3 }}>
                        <Divider sx={{ mb: 3 }} />
                        <Box
                          sx={{
                            flexGrow: 1,
                            // backgroundColor: "red",
                            // height: "150%",
                            mb: 5,
                          }}
                        >
                          <Grid container spacing={4}>
                            {/* Shipping Information */}
                            <Grid size={{ xs: 12, sm: 4 }}>
                              <Card
                                variant="outlined"
                                sx={{
                                  height: "100%",
                                  p: 2,
                                  bgcolor: theme.palette.background.default,
                                  borderRadius: 2,
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    mb: 2,
                                  }}
                                >
                                  <LocationOn color="primary" sx={{ mr: 1 }} />
                                  <Typography variant="h6" fontWeight="bold">
                                    Shipping Details
                                  </Typography>
                                </Box>

                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    mb: 1.5,
                                  }}
                                >
                                  <Person
                                    fontSize="small"
                                    color="action"
                                    sx={{ mr: 1.5 }}
                                  />
                                  <Typography variant="body2">
                                    {order?.name}
                                  </Typography>
                                </Box>

                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    mb: 1.5,
                                  }}
                                >
                                  <Phone
                                    fontSize="small"
                                    color="action"
                                    sx={{ mr: 1.5 }}
                                  />
                                  <Typography variant="body2">
                                    {order?.phone}
                                  </Typography>
                                </Box>

                                <Box sx={{ display: "flex", mb: 1 }}>
                                  <LocationOn
                                    fontSize="small"
                                    color="action"
                                    sx={{ mr: 1.5, mt: 0.5 }}
                                  />
                                  <Typography variant="body2">
                                    {order?.address}, {order?.location},{" "}
                                    {order?.city}
                                  </Typography>
                                </Box>
                                {order?.note != "" && (
                                  <Box sx={{ display: "flex", mb: 1 }}>
                                    <Note
                                      fontSize="small"
                                      color="action"
                                      sx={{ mr: 1.5, mt: 0.5 }}
                                    />
                                    <Typography variant="body2">
                                      {order?.note}
                                    </Typography>
                                  </Box>
                                )}
                                {order?.feedback != "" && (
                                  <Box sx={{ display: "flex", mb: 1 }}>
                                    <RateReviewIcon
                                      fontSize="small"
                                      color="action"
                                      sx={{ mr: 1.5, mt: 0.5 }}
                                    />
                                    <Typography variant="body2">
                                      {order?.feedback}
                                    </Typography>
                                  </Box>
                                )}
                              </Card>
                            </Grid>

                            {/* Payment Information */}
                            <Grid size={{ xs: 12, sm: 4 }}>
                              <Card
                                variant="outlined"
                                sx={{
                                  height: "100%",
                                  p: 2,
                                  bgcolor: theme.palette.background.default,
                                  borderRadius: 2,
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    mb: 2,
                                  }}
                                >
                                  <CreditCard color="primary" sx={{ mr: 1 }} />
                                  <Typography variant="h6" fontWeight="bold">
                                    Payment Information
                                  </Typography>
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                  >
                                    PAYMENT METHOD
                                  </Typography>
                                  <Chip
                                    label={order?.paymentMethod.toUpperCase()}
                                    variant="outlined"
                                    size="small"
                                    color="primary"
                                    sx={{ mt: 0.5 }}
                                  />
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                  >
                                    PAYMENT STATUS
                                  </Typography>
                                  <Chip
                                    label={order?.paymentStatus.toUpperCase()}
                                    variant="outlined"
                                    size="small"
                                    color={
                                      order?.paymentStatus === "paid"
                                        ? "success"
                                        : "warning"
                                    }
                                    sx={{ mt: 0.5 }}
                                  />
                                </Box>

                                {order?.paymentMethod === "upi" && (
                                  <Box>
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                    >
                                      TRANSACTION ID
                                    </Typography>
                                    <Typography
                                      variant="body2"
                                      sx={{
                                        mt: 0.5,
                                        fontFamily: "monospace",
                                        letterSpacing: 0.5,
                                      }}
                                    >
                                      {order?.transactionId}
                                    </Typography>
                                  </Box>
                                )}
                              </Card>
                            </Grid>

                            {/* Order Items */}
                            <Grid size={{ xs: 12, sm: 4 }}>
                              <Card
                                variant="outlined"
                                sx={{
                                  height: "100%",
                                  p: 2,
                                  bgcolor: theme.palette.background.default,
                                  borderRadius: 2,
                                }}
                              >
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    mb: 2,
                                  }}
                                >
                                  <ReceiptLong color="primary" sx={{ mr: 1 }} />
                                  <Typography variant="h6" fontWeight="bold">
                                    Order Summary
                                  </Typography>
                                </Box>

                                <Box
                                  sx={{
                                    maxHeight: 150,
                                    overflowY: "auto",
                                    pr: 1,
                                    mb: 2,
                                  }}
                                >
                                  {order?.products?.map((item, index) => (
                                    <Box
                                      key={index}
                                      sx={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        py: 1,
                                        borderBottom:
                                          index !== order?.products.length - 1
                                            ? `1px solid ${theme.palette.divider}`
                                            : "none",
                                      }}
                                    >
                                      <Typography variant="body2">
                                        {item.quantity} ×{" "}
                                        {item?.product?.title?.length > 35
                                          ? item?.product?.title?.slice(0, 35) +
                                            "..."
                                          : item?.product?.title ||
                                            `Product #${index + 1}`}
                                      </Typography>
                                      <Typography
                                        variant="body2"
                                        fontWeight="medium"
                                      >
                                        ₹
                                        {(
                                          item.price * item.quantity
                                        ).toLocaleString()}
                                      </Typography>
                                    </Box>
                                  ))}
                                </Box>

                                <Divider />

                                <Box
                                  sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    mt: 2,
                                  }}
                                >
                                  <Typography variant="subtitle2">
                                    Total Amount
                                  </Typography>
                                  <Typography
                                    variant="subtitle1"
                                    fontWeight="bold"
                                  >
                                    ₹
                                    {calculateTotal(
                                      order?.products
                                    ).toLocaleString()}
                                  </Typography>
                                </Box>
                              </Card>
                            </Grid>
                          </Grid>
                        </Box>

                        {/* Action Buttons */}
                        <Box
                          sx={
                            {
                              // mt: 3,
                              // display: "flex",
                              // justifyContent: "flex-end",
                              // gap: 2,
                            }
                          }
                        >
                          {order?.status === "Placed" && (
                            <CancelOrder
                              orderData={order}
                              setExpandedOrder={setExpandedOrder}
                            />
                          )}
                          {/* <Button
                            variant="outlined"
                            startIcon={<LocalShipping />}
                            sx={{ borderRadius: 6 }}
                          >
                            Track Order
                          </Button>
                          <Button
                            variant="contained"
                            color="primary"
                            startIcon={<ReceiptLong />}
                            sx={{ borderRadius: 6 }}
                          >
                            Download Invoice
                          </Button> */}
                        </Box>
                      </Box>
                    )}
                  </Box>
                </Card>
              ))}
            </Box>
          )}
        </Card>
      </Container>
    </Box>
  );
}
