import * as React from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Typography,
  Box,
  IconButton,
  Divider,
  Paper,
  useTheme,
  Slide,
  Avatar,
  useMediaQuery,
} from "@mui/material";
import { useContext } from "react";
import { Customer } from "../Context/CustomerContext";
import {
  ErrorOutline,
  CloseRounded,
  WarningAmber,
  Cancel,
  CheckCircle,
} from "@mui/icons-material";

// Slide transition for dialog
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function CancelOrder({ orderData, setExpandedOrder }) {
  const { cancelOrder } = useContext(Customer);
  const [open, setOpen] = React.useState(false);
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [isError, setIsError] = React.useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const handleClickOpen = () => {
    setOpen(true);
    setIsProcessing(false);
    setIsSuccess(false);
    setIsError(false);
  };

  const handleClose = () => {
    if (isProcessing) return; // Prevent closing during processing
    setOpen(false);
  };

  const handleAgree = async () => {
    try {
      setIsProcessing(true); // Start processing

      setTimeout(() => {
        setIsSuccess(true); // Show success after 2 seconds
      }, 2000);

      setTimeout(async () => {
        await cancelOrder(orderData._id); // Call cancel API
        setIsProcessing(false); // Stop processing
        setIsSuccess(false); // Hide success
        setOpen(false); // Close dialog
        setExpandedOrder(null);
      }, 5000); // Total 5 seconds from start
    } catch (err) {
      console.error("Error canceling order:", err);
      setIsError(true);
      setIsProcessing(false);
    }
  };

  return (
    <React.Fragment>
      <Button
        variant="outlined"
        color="error"
        onClick={handleClickOpen}
        startIcon={<Cancel />}
        sx={{
          borderRadius: 6,
          textTransform: "none",
          px: 2,
          borderWidth: 1.5,
          "&:hover": {
            borderWidth: 1.5,
            bgcolor: "error.50",
          },
        }}
      >
        Cancel Order
      </Button>

      <Dialog
        maxWidth="sm"
        fullWidth
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        TransitionComponent={Transition}
        PaperProps={{
          elevation: 8,
          sx: {
            borderRadius: { xs: 0, sm: 3 },
            overflow: "hidden",
          },
        }}
      >
        {/* Dialog Header */}
        <DialogTitle
          sx={{
            p: 0,
            position: "relative",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              bgcolor: isSuccess
                ? "success.50"
                : isError
                ? "error.50"
                : "#FFF8E1",
              p: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Avatar
                sx={{
                  bgcolor: isSuccess
                    ? "success.main"
                    : isError
                    ? "error.main"
                    : "warning.main",
                  mr: 2,
                }}
              >
                {isSuccess ? (
                  <CheckCircle />
                ) : isError ? (
                  <ErrorOutline />
                ) : (
                  <WarningAmber />
                )}
              </Avatar>
              <Typography variant="h6" component="h2" fontWeight="bold">
                {isSuccess
                  ? "Order Cancelled Successfully!"
                  : isError
                  ? "Failed to Cancel Order"
                  : "Cancel Order Confirmation"}
              </Typography>
            </Box>
            {!isProcessing && (
              <IconButton
                aria-label="close"
                onClick={handleClose}
                sx={{
                  color: isSuccess
                    ? "success.main"
                    : isError
                    ? "error.main"
                    : "warning.main",
                }}
              >
                <CloseRounded />
              </IconButton>
            )}
          </Box>
        </DialogTitle>

        <Divider />

        {/* Dialog Content */}
        <DialogContent sx={{ pt: 4, pb: 3 }}>
          {isSuccess ? (
            <Box sx={{ textAlign: "center", py: 2 }}>
              <Avatar
                sx={{
                  bgcolor: "success.main",
                  width: 70,
                  height: 70,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <CheckCircle sx={{ fontSize: 40 }} />
              </Avatar>
              <Typography variant="h6" gutterBottom>
                Your order has been cancelled
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Order #{orderData._id?.slice(-6).toUpperCase()} has been
                cancelled successfully.
              </Typography>
            </Box>
          ) : isError ? (
            <Box sx={{ textAlign: "center", py: 2 }}>
              <Avatar
                sx={{
                  bgcolor: "error.main",
                  width: 70,
                  height: 70,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <ErrorOutline sx={{ fontSize: 40 }} />
              </Avatar>
              <Typography variant="h6" gutterBottom>
                Something went wrong
              </Typography>
              <Typography variant="body1" color="text.secondary">
                We couldn't cancel your order. Please try again or contact
                customer support.
              </Typography>
            </Box>
          ) : (
            <>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  mb: 3,
                }}
              >
                <Box
                  sx={{
                    mb: { xs: 2, sm: 0 },
                    mr: { sm: 3 },
                    textAlign: { xs: "center", sm: "left" },
                    display: "flex",
                    justifyContent: "flex-start",
                    alignItems: "start",
                    gap: 2,
                  }}
                >
                  <Paper
                    // elevation={1}
                    sx={{
                      p: 1,
                      bgcolor: "#FFECB3",
                      borderRadius: 2,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 1,
                    }}
                  >
                    <WarningAmber color="warning" fontSize="small" />
                  </Paper>
                  <Box sx={{ width: "100%" }}>
                    <Typography variant="h6" gutterBottom fontWeight="medium">
                      Are you sure you want to cancel this order?
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      paragraph
                    >
                      This action cannot be undone. Once cancelled, your order
                      will be removed from processing
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: theme.palette.background.default,
                  mb: 2,
                }}
              >
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  gutterBottom
                >
                  ORDER DETAILS
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography variant="body2">Order ID:</Typography>
                  <Typography variant="body2" fontWeight="medium">
                    #{orderData._id?.slice(-6).toUpperCase()}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography variant="body2">Items:</Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {orderData?.products?.reduce(
                      (total, item) => total + item.quantity,
                      0
                    ) || 0}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="body2">Payment Method:</Typography>
                  <Typography
                    variant="body2"
                    fontWeight="medium"
                    sx={{ textTransform: "uppercase" }}
                  >
                    {orderData.paymentMethod}
                  </Typography>
                </Box>
              </Paper>

              <DialogContentText
                sx={{
                  bgcolor: "error.50",
                  p: 2,
                  borderRadius: 1,
                  color: "error.dark",
                  fontSize: "0.875rem",
                }}
              >
                <strong>Note:</strong> Cancelling your order is a permanent
                action and cannot be undone. Please ensure you want to proceed
                before confirming cancellation.
              </DialogContentText>
            </>
          )}
        </DialogContent>

        {/* Dialog Actions */}
        {!isSuccess && (
          <>
            <Divider />
            <DialogActions sx={{ px: 3, py: 2 }}>
              {isError ? (
                <>
                  <Button
                    onClick={handleClose}
                    sx={{
                      borderRadius: 6,
                      textTransform: "none",
                    }}
                  >
                    Close
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleAgree}
                    sx={{
                      borderRadius: 6,
                      textTransform: "none",
                      bgcolor: theme.palette.primary.main,
                      "&:hover": {
                        bgcolor: theme.palette.primary.dark,
                      },
                    }}
                  >
                    Try Again
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    onClick={handleClose}
                    disabled={isProcessing}
                    sx={{
                      borderRadius: 6,
                      textTransform: "none",
                    }}
                  >
                    No, Keep Order
                  </Button>
                  <Button
                    onClick={handleAgree}
                    autoFocus
                    color="error"
                    variant="contained"
                    disabled={isProcessing}
                    startIcon={<Cancel />}
                    sx={{
                      borderRadius: 6,
                      textTransform: "none",
                      position: "relative",
                      pl: isProcessing ? 4 : 2,
                    }}
                  >
                    {isProcessing ? (
                      <>
                        <Box
                          sx={{
                            position: "absolute",
                            left: "50%",
                            marginLeft: "-12px",
                          }}
                          className="loading-spinner"
                        >
                          <Box
                            sx={{
                              width: 20,
                              height: 20,
                              border: "3px solid rgba(255,255,255,0.3)",
                              borderRadius: "50%",
                              borderTopColor: "#fff",
                              animation: "spin 1s ease-in-out infinite",
                              "@keyframes spin": {
                                to: {
                                  transform: "rotate(360deg)",
                                },
                              },
                            }}
                          />
                        </Box>
                        <span style={{ visibility: "hidden" }}>Processing</span>
                      </>
                    ) : (
                      "Yes, Cancel Order"
                    )}
                  </Button>
                </>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </React.Fragment>
  );
}
