import DescriptionIcon from "@mui/icons-material/Description";
import {
  Box,
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Grid,
  Card,
  CardContent,
  Divider,
  Stack,
  Tooltip,
  CircularProgress,
  Rating,
} from "@mui/material";
import React, { useState, useEffect, useContext } from "react";
import PageBanner from "../Components/PageBanner";

// Import icons
import VisibilityIcon from "@mui/icons-material/Visibility";
import CancelIcon from "@mui/icons-material/Cancel";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import RefreshIcon from "@mui/icons-material/Refresh";
import CloseIcon from "@mui/icons-material/Close";
import Invoice from "../Components/Invoice";
import { Employee } from "../Context/EmployeeContext";

// Status badge colors
const getStatusColor = (status) => {
  switch (status) {
    case "Delivered":
      return "success";
    case "Confirmed":
      return "info";
    case "Cancelled":
      return "error";
    case "Placed":
      return "warning";
    default:
      return "default";
  }
};

// Payment status colors
const getPaymentStatusColor = (status) => {
  switch (status) {
    case "paid":
      return "success";
    case "pending":
      return "warning";
    // case "Denied":
    //   return "error";
    default:
      return "default";
  }
};

export default function ViewOrders() {
  const { allOrders, getOrders, updateOrder } = useContext(Employee);

  // State
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [viewOrderDialog, setViewOrderDialog] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dateSort, setDateSort] = useState("desc"); // 'asc' or 'desc'

  // Fetch orders on component mount
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      getOrders();
      setLoading(false);
    }, 2000);
  }, []);
  //   console.log(allOrders);
  // Filter orders based on search and filters
  useEffect(() => {
    // if (!allOrders) return;

    let filtered = [...allOrders];

    // Apply search term filter
    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.phone.includes(searchTerm)
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((order) => order.status === statusFilter);
    }

    // Apply payment filter
    if (paymentFilter !== "all") {
      filtered = filtered.filter(
        (order) => order.paymentStatus === paymentFilter
      );
    }

    // Apply sorting by date
    filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      return dateSort === "desc" ? dateB - dateA : dateA - dateB;
    });
    // console.log(filtered);
    setFilteredOrders(filtered);
  }, [allOrders, searchTerm, statusFilter, paymentFilter, dateSort]);

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // View order details
  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setViewOrderDialog(true);
  };

  // Close order details dialog
  const handleCloseDialog = () => {
    setViewOrderDialog(false);
  };

  // Calculate total amount for an order
  const calculateTotal = (products) => {
    return products.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  // Format date
  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Handle order status change
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setLoading(true);
      setViewOrderDialog(false);
      setTimeout(async () => {
        await updateOrder(orderId, newStatus);
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error("Error updating order status:", error);
      setLoading(false);
    }
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setPaymentFilter("all");
    setDateSort("desc");
  };

  // Toggle date sort
  const toggleDateSort = () => {
    setDateSort((prev) => (prev === "desc" ? "asc" : "desc"));
  };

  return (
    <div>
      <Box sx={{ minHeight: "91vh" }}>
        <Box sx={{ backgroundColor: "white", py: 3 }}>
          <Container maxWidth="xl">
            <PageBanner
              firstTitle="Home"
              secondTitle="Orders"
              secondTitleLink="/admin/orders"
            />
          </Container>
        </Box>

        <Box sx={{ py: 3 }}>
          <Container maxWidth="xl">
            <Paper sx={{ p: 3, mb: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 3,
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Typography variant="h5" fontWeight="bold">
                  Orders Overview
                </Typography>

                <Box sx={{ display: "flex", gap: 1 }}>
                  <Tooltip title="Refresh Orders">
                    <IconButton
                      color="primary"
                      onClick={() => {
                        setLoading(true);
                        setTimeout(() => {
                          getOrders();
                          setLoading(false);
                        }, 2000);
                      }}
                      disabled={loading}
                    >
                      {loading ? (
                        <CircularProgress size={24} />
                      ) : (
                        <RefreshIcon />
                      )}
                    </IconButton>
                  </Tooltip>

                  <Tooltip
                    title={`Sort by Date (${
                      dateSort === "desc" ? "Newest First" : "Oldest First"
                    })`}
                  >
                    <IconButton color="primary" onClick={toggleDateSort}>
                      <FilterListIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>

              {/* Order Statistics */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <Card sx={{ bgcolor: "#e3f2fd" }}>
                    <CardContent>
                      <Typography variant="subtitle2" color="text.secondary">
                        Total Orders
                      </Typography>
                      <Typography variant="h4">
                        {allOrders?.length || 0}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <Card sx={{ bgcolor: "#e8f5e9" }}>
                    <CardContent>
                      <Typography variant="subtitle2" color="text.secondary">
                        Delivered
                      </Typography>
                      <Typography variant="h4">
                        {allOrders?.filter(
                          (order) => order.status === "Delivered"
                        ).length || 0}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <Card sx={{ bgcolor: "#fff3e0" }}>
                    <CardContent>
                      <Typography variant="subtitle2" color="text.secondary">
                        Processing
                      </Typography>
                      <Typography variant="h4">
                        {allOrders?.filter(
                          (order) =>
                            order.status === "Placed" ||
                            order.status === "Confirmed"
                        ).length || 0}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <Card sx={{ bgcolor: "#ffebee" }}>
                    <CardContent>
                      <Typography variant="subtitle2" color="text.secondary">
                        Cancelled
                      </Typography>
                      <Typography variant="h4">
                        {allOrders?.filter(
                          (order) => order.status === "Cancelled"
                        ).length || 0}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              {/* Filters */}
              <Box sx={{ display: "flex", mb: 3, gap: 2, flexWrap: "wrap" }}>
                <TextField
                  label="Search order"
                  variant="outlined"
                  size="small"
                  placeholder="search order by order id or customer name, phone or email"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  sx={{ minWidth: 200, flex: 1 }}
                  InputProps={{
                    endAdornment: searchTerm ? (
                      <IconButton
                        size="small"
                        onClick={() => setSearchTerm("")}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    ) : (
                      <SearchIcon fontSize="small" color="action" />
                    ),
                  }}
                />

                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <InputLabel>Order Status</InputLabel>
                  <Select
                    value={statusFilter}
                    label="Order Status"
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <MenuItem value="all">All </MenuItem>
                    <MenuItem value="Placed">Placed</MenuItem>
                    {/* <MenuItem value="Processing">Processing</MenuItem> */}
                    <MenuItem value="Confirmed">Confirmed</MenuItem>
                    <MenuItem value="Delivered">Delivered</MenuItem>
                    <MenuItem value="Cancelled">Cancelled</MenuItem>
                  </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <InputLabel>Payment Status</InputLabel>
                  <Select
                    value={paymentFilter}
                    label="Payment Status"
                    onChange={(e) => setPaymentFilter(e.target.value)}
                  >
                    <MenuItem value="all">All</MenuItem>
                    <MenuItem value="paid">Paid</MenuItem>
                    <MenuItem value="pending">Pending</MenuItem>
                  </Select>
                </FormControl>

                <Button
                  variant="outlined"
                  startIcon={<RefreshIcon />}
                  onClick={handleResetFilters}
                >
                  Reset
                </Button>
              </Box>

              {/* Orders Table */}
              {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
                  <CircularProgress />
                </Box>
              ) : filteredOrders.length > 0 ? (
                <>
                  <TableContainer component={Paper} variant="outlined">
                    <Table sx={{ minWidth: 650 }}>
                      <TableHead>
                        <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                          <TableCell>Order ID</TableCell>
                          <TableCell>Customer</TableCell>
                          <TableCell>Date</TableCell>
                          <TableCell>Items</TableCell>
                          <TableCell align="right">Total</TableCell>
                          <TableCell>Payment</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell align="center">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredOrders
                          .slice(
                            page * rowsPerPage,
                            page * rowsPerPage + rowsPerPage
                          )
                          .map((order, index) => (
                            <TableRow key={order._id} hover>
                              <TableCell>
                                <Typography
                                  variant="body2"
                                  fontFamily="monospace"
                                >
                                  {order._id.substring(order._id.length - 8)}
                                  {/* {index + 1} */}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2" fontWeight="medium">
                                  {order.name}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {order.email}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2">
                                  {formatDate(order.createdAt)}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2">
                                  {order.products.length} items
                                </Typography>
                              </TableCell>
                              <TableCell align="right">
                                <Typography variant="body2" fontWeight="bold">
                                  ₹{calculateTotal(order.products)}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Box
                                  sx={{
                                    display: "flex",
                                    // justifyContent: "flex-start",
                                    alignItems: "center",
                                    flexDirection: "column",
                                  }}
                                >
                                  <Chip
                                    size="small"
                                    label={order.paymentMethod.toUpperCase()}
                                    variant="outlined"
                                    sx={{ mr: 1, mb: 1 }}
                                  />
                                  <Chip
                                    size="small"
                                    label={order.paymentStatus.toUpperCase()}
                                    color={getPaymentStatusColor(
                                      order.paymentStatus
                                    )}
                                  />
                                </Box>
                              </TableCell>
                              <TableCell>
                                <Box
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    flexDirection: "column",
                                  }}
                                >
                                  <Chip
                                    label={order.status}
                                    color={getStatusColor(order.status)}
                                    size="small"
                                  />
                                  {order?.rating && (
                                    <Box sx={{ mt: 1 }}>
                                      <Rating
                                        size="small"
                                        readOnly
                                        precision={0.5}
                                        value={order?.rating}
                                      />
                                    </Box>
                                  )}
                                </Box>
                              </TableCell>
                              <TableCell align="center">
                                <Box
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                  }}
                                >
                                  <Tooltip title="View Order Details">
                                    <IconButton
                                      color="primary"
                                      size="small"
                                      onClick={() => handleViewOrder(order)}
                                    >
                                      <VisibilityIcon fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                  <Invoice order={order} />
                                </Box>
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    component="div"
                    count={filteredOrders.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                  />
                </>
              ) : (
                <Box sx={{ textAlign: "center", py: 4 }}>
                  <Typography color="text.secondary">
                    No orders found matching your filters
                  </Typography>
                  <Button
                    variant="text"
                    sx={{ mt: 1 }}
                    onClick={handleResetFilters}
                  >
                    Clear Filters
                  </Button>
                </Box>
              )}
            </Paper>
          </Container>
        </Box>
      </Box>

      {/* Order Details Dialog */}
      {selectedOrder && (
        <Dialog
          open={viewOrderDialog}
          onClose={handleCloseDialog}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h6">
              Order Details #
              {selectedOrder._id.substring(selectedOrder._id.length - 8)}
            </Typography>
            <IconButton onClick={handleCloseDialog} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers>
            <Grid container spacing={3}>
              {/* Order Status */}
              {/* <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom
                  >
                    Order Status
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      gap: 1,
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                    }}
                  >
                    <Button
                      variant={
                        selectedOrder.status === "Pending"
                          ? "contained"
                          : "outlined"
                      }
                      size="small"
                      color="warning"
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, "Pending")
                      }
                      startIcon={<Chip size="small" label="1" />}
                    >
                      Pending
                    </Button>
                    <Button
                      variant={
                        selectedOrder.status === "Processing"
                          ? "contained"
                          : "outlined"
                      }
                      size="small"
                      color="info"
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, "Processing")
                      }
                      startIcon={<Chip size="small" label="2" />}
                    >
                      Processing
                    </Button>
                    <Button
                      variant={
                        selectedOrder.status === "Shipped"
                          ? "contained"
                          : "outlined"
                      }
                      size="small"
                      color="primary"
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, "Shipped")
                      }
                      startIcon={<Chip size="small" label="3" />}
                    >
                      Shipped
                    </Button>
                    <Button
                      variant={
                        selectedOrder.status === "Delivered"
                          ? "contained"
                          : "outlined"
                      }
                      size="small"
                      color="success"
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, "Delivered")
                      }
                      startIcon={<Chip size="small" label="4" />}
                    >
                      Delivered
                    </Button>
                    <Button
                      variant={
                        selectedOrder.status === "Cancelled"
                          ? "contained"
                          : "outlined"
                      }
                      size="small"
                      color="error"
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, "Cancelled")
                      }
                      startIcon={<CancelIcon fontSize="small" />}
                    >
                      Cancel
                    </Button>
                  </Box>
                </Paper>
              </Grid> */}

              {/* Order Info */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <Paper variant="outlined" sx={{ p: 2, height: "100%" }}>
                  <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    gutterBottom
                  >
                    Order Information
                  </Typography>
                  <Divider sx={{ mb: 2 }} />

                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Order ID
                      </Typography>
                      <Typography variant="body2" fontFamily="monospace">
                        {selectedOrder._id}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Date Placed
                      </Typography>
                      <Typography variant="body2">
                        {formatDate(selectedOrder.createdAt)}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Last Updated
                      </Typography>
                      <Typography variant="body2">
                        {formatDate(selectedOrder.updatedAt)}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Status
                      </Typography>
                      <Box>
                        <Chip
                          label={selectedOrder.status}
                          color={getStatusColor(selectedOrder.status)}
                          size="small"
                        />
                      </Box>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Customer Note
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.note || "No note provided"}
                      </Typography>
                    </Box>
                    {selectedOrder?.feedback != "" && (
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Feedback
                        </Typography>
                        <Typography variant="body2">
                          {selectedOrder?.feedback || "No feedback provided"}
                        </Typography>
                      </Box>
                    )}
                  </Stack>
                </Paper>
              </Grid>

              {/* Customer Info */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <Paper variant="outlined" sx={{ p: 2, height: "100%" }}>
                  <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    gutterBottom
                  >
                    Customer Details
                  </Typography>
                  <Divider sx={{ mb: 2 }} />

                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Name
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.name}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Email
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.email}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Phone
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.phone}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Shipping Address
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.address}, {selectedOrder.city}
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.location}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>

              {/* Payment Info */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    gutterBottom
                  >
                    Payment Information
                  </Typography>
                  <Divider sx={{ mb: 2 }} />

                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Payment Method
                      </Typography>
                      <Typography variant="body2" textTransform="uppercase">
                        {selectedOrder.paymentMethod === "cod"
                          ? "Cash on Delivery"
                          : selectedOrder.paymentMethod}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Payment Status
                      </Typography>
                      <Box>
                        <Chip
                          label={selectedOrder.paymentStatus}
                          color={getPaymentStatusColor(
                            selectedOrder.paymentStatus
                          )}
                          size="small"
                        />
                      </Box>
                    </Box>

                    {selectedOrder.transactionId && (
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Transaction ID
                        </Typography>
                        <Typography variant="body2" fontFamily="monospace">
                          {selectedOrder.transactionId}
                        </Typography>
                      </Box>
                    )}
                  </Stack>
                </Paper>
              </Grid>

              {/* Order Summary */}
              <Grid size={{ xs: 12, sm: 6 }}>
                <Paper variant="outlined" sx={{ p: 2 }}>
                  <Typography
                    variant="subtitle1"
                    fontWeight="bold"
                    gutterBottom
                  >
                    Order Summary
                  </Typography>
                  <Divider sx={{ mb: 2 }} />

                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Items Count
                      </Typography>
                      <Typography variant="body2">
                        {selectedOrder.products.length} product(s)
                      </Typography>
                    </Box>

                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Total Amount
                      </Typography>
                      <Typography variant="body1" fontWeight="bold">
                        ₹{calculateTotal(selectedOrder.products)}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>

              {/* Order Items */}
              <Grid size={{ xs: 12 }}>
                <Paper variant="outlined" sx={{ p: 0 }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                        <TableCell>#</TableCell>
                        <TableCell>Product</TableCell>
                        <TableCell align="right">Price</TableCell>
                        <TableCell align="center">Quantity</TableCell>
                        <TableCell align="right">Total</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedOrder.products.map((item, index) => (
                        <TableRow key={item._id} hover>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>
                            <Typography variant="body2" fontWeight="medium">
                              {item.product.title}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              ID:{" "}
                              {item.product._id.substring(
                                item.product._id.length - 8
                              )}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">₹{item.price}</TableCell>
                          <TableCell align="center">{item.quantity}</TableCell>
                          <TableCell align="right">
                            ₹{item.price * item.quantity}
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow>
                        <TableCell colSpan={3} />
                        <TableCell align="right">
                          <Typography variant="subtitle2">
                            Grand Total:
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="subtitle1" fontWeight="bold">
                            ₹{calculateTotal(selectedOrder.products)}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Paper>
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ p: 2, justifyContent: "space-between" }}>
            <Button onClick={handleCloseDialog} variant="outlined">
              Close
            </Button>

            <Box>
              {/* For Cash on Delivery (COD) orders */}
              {selectedOrder.paymentMethod === "cod" &&
                selectedOrder?.status === "Placed" && (
                  <>
                    <Button
                      variant="contained"
                      color="warning"
                      startIcon={<CancelIcon />}
                      sx={{ mr: 1 }}
                      disabled={selectedOrder.status === "Cancelled"}
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, {
                          status: "Cancelled",
                        })
                      }
                    >
                      Cancel Order
                    </Button>

                    <Button
                      variant="contained"
                      color="info"
                      startIcon={<CheckCircleIcon />}
                      disabled={selectedOrder.status === "Cancelled"}
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, {
                          status: "Confirmed",
                        })
                      }
                    >
                      Confirm Order
                    </Button>
                  </>
                )}
              {selectedOrder?.status === "Confirmed" && (
                <>
                  <Tooltip
                    title={
                      selectedOrder?.paymentMethod == "cod" &&
                      `Make sure you have collected the amount ${calculateTotal(
                        selectedOrder.products
                      )} from ${selectedOrder?.name}!`
                    }
                    placement="top"
                    color="warning"
                    arrow
                  >
                    <Button
                      variant="contained"
                      color="success"
                      startIcon={<CheckCircleIcon />}
                      sx={{ mr: 1 }}
                      disabled={selectedOrder.status === "Cancelled"}
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, {
                          status: "Delivered",
                          paymentStatus: "paid",
                        })
                      }
                    >
                      Delivered
                    </Button>
                  </Tooltip>
                </>
              )}

              {/* For UPI orders with pending paymentStatus */}
              {selectedOrder.paymentMethod === "upi" &&
                selectedOrder.paymentStatus === "pending" && (
                  <>
                    <Button
                      variant="contained"
                      color="success"
                      startIcon={<CheckCircleIcon />}
                      sx={{ mr: 1 }}
                      disabled={selectedOrder.status === "Cancelled"}
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, {
                          status: "Confirmed",
                          paymentStatus: "paid",
                        })
                      }
                    >
                      Verify Payment
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      startIcon={<CancelIcon />}
                      disabled={selectedOrder.status === "Cancelled"}
                      onClick={() =>
                        handleStatusChange(selectedOrder._id, {
                          status: "Cancelled",
                          paymentStatus: "pending",
                        })
                      }
                    >
                      Deny Payment
                    </Button>
                  </>
                )}
            </Box>
          </DialogActions>
        </Dialog>
      )}
    </div>
  );
}
