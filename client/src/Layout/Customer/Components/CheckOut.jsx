import * as React from "react";
import {
  Button,
  Dialog,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Slide,
  Box,
  Grid,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Alert,
  Chip,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  InputAdornment,
  Avatar,
  Badge,
  Fade,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PersonIcon from "@mui/icons-material/Person";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PaymentIcon from "@mui/icons-material/Payment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import HomeIcon from "@mui/icons-material/Home";
import NoteIcon from "@mui/icons-material/Note";
import { useContext } from "react";
import { Customer } from "../Context/CustomerContext";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function Checkout({ productsInCart, host }) {
  const { placeOrder } = useContext(Customer);
  const [open, setOpen] = React.useState(false);
  const [activeStep, setActiveStep] = React.useState(0);
  const [formInfo, setFormInfo] = React.useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    city: "",
    pinCode: "",
    address: "",
    note: "",
    paymentMethod: "",
    transactionId: "",
  });

  const steps = ["Cart Review", "Customer Details", "Payment Method"];

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setActiveStep(0);
    setFormInfo({
      name: "",
      phone: "",
      email: "",
      location: "",
      city: "",
      pinCode: "",
      address: "",
      note: "",
      paymentMethod: "",
    });
  };

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSubmit = () => {
    if (!formInfo.paymentMethod) return;

    const formattedProducts = productsInCart.map((item) => ({
      product: item.product._id,
      quantity: Number(item.quantity),
      price: Number(item.product.price),
    }));

    // console.log("Form Info:", formInfo);
    // console.log("Formatted Products:", formattedProducts);
    const completeData = { ...formInfo, products: formattedProducts };
    placeOrder(completeData);
    // handleClose();
  };

  const isStepValid = (step) => {
    switch (step) {
      case 0:
        return productsInCart?.length > 0;
      case 1:
        return (
          formInfo.name &&
          formInfo.phone &&
          formInfo.email &&
          formInfo.location &&
          formInfo.city &&
          formInfo.pinCode &&
          formInfo.address
        );
      case 2:
        return (
          formInfo.paymentMethod === "cod" ||
          (formInfo.paymentMethod === "upi" && formInfo.transactionId)
        );
      default:
        return true;
    }
  };

  const totalAmount =
    productsInCart?.reduce(
      (total, item) => total + item.quantity * item.product.price,
      0
    ) || 0;

  const totalItems =
    productsInCart?.reduce((total, item) => total + +item.quantity, 0) || 0;

  // Step content rendering
  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Fade in={activeStep === 0}>
            <Box sx={{ p: 2 }}>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ fontWeight: 600, color: "#424242" }}
              >
                Your Cart ({totalItems} items)
              </Typography>

              <Card
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  overflow: "hidden",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  mb: 3,
                }}
              >
                {productsInCart?.length === 0 ? (
                  <CardContent sx={{ textAlign: "center", py: 4 }}>
                    <ShoppingCartIcon
                      sx={{ fontSize: 60, color: "#e0e0e0", mb: 2 }}
                    />
                    <Typography variant="h6" color="text.secondary">
                      Your cart is empty
                    </Typography>
                    <Button
                      variant="outlined"
                      sx={{ mt: 2 }}
                      onClick={handleClose}
                    >
                      Continue Shopping
                    </Button>
                  </CardContent>
                ) : (
                  <>
                    <List sx={{ bgcolor: "background.paper" }}>
                      {productsInCart.map((product, index) => (
                        <React.Fragment key={index}>
                          <ListItem alignItems="flex-start" sx={{ py: 2 }}>
                            <Avatar
                              variant="rounded"
                              src={`${host}/uploads/picture/${product?.product?.picture}`}
                              alt={product?.product?.title}
                              sx={{ mr: 2, width: 60, height: 60 }}
                            >
                              {product?.product?.title?.[0]}
                            </Avatar>
                            <ListItemText
                              primary={
                                <Typography
                                  variant="subtitle1"
                                  fontWeight="bold"
                                >
                                  {product?.product?.title}
                                </Typography>
                              }
                              secondary={
                                <Box>
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mb: 1 }}
                                  >
                                    {product?.product?.description?.substring(
                                      0,
                                      60
                                    )}
                                    {product?.product?.description?.length >
                                      60 && "..."}
                                  </Typography>
                                  <Box
                                    sx={{
                                      display: "flex",
                                      justifyContent: "space-between",
                                      alignItems: "center",
                                    }}
                                  >
                                    <Chip
                                      size="small"
                                      label={`Qty: ${product.quantity}`}
                                      color="warning"
                                      variant="outlined"
                                    />
                                    <Typography
                                      variant="body2"
                                      sx={{ fontWeight: 600 }}
                                    >
                                      ₹
                                      {product?.product?.price *
                                        product.quantity}
                                    </Typography>
                                  </Box>
                                </Box>
                              }
                            />
                          </ListItem>
                          {index !== productsInCart.length - 1 && <Divider />}
                        </React.Fragment>
                      ))}
                    </List>

                    {/* Grand Total */}
                    <Box sx={{ bgcolor: "#f5f5f5", p: 2 }}>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        sx={{ mb: 1 }}
                      >
                        <Typography variant="body2">Subtotal</Typography>
                        <Typography variant="body2">₹{totalAmount}</Typography>
                      </Box>
                      <Box
                        display="flex"
                        justifyContent="space-between"
                        sx={{ mb: 1 }}
                      >
                        <Typography variant="body2">Shipping</Typography>
                        <Typography variant="body2">Free</Typography>
                      </Box>
                      <Divider sx={{ my: 1 }} />
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="subtitle1" fontWeight="bold">
                          Grand Total
                        </Typography>
                        <Typography
                          variant="subtitle1"
                          fontWeight="bold"
                          color="warning"
                        >
                          ₹{totalAmount}
                        </Typography>
                      </Box>
                    </Box>
                  </>
                )}
              </Card>
            </Box>
          </Fade>
        );
      case 1:
        return (
          <Fade in={activeStep === 1}>
            <Box sx={{ p: 2 }}>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ fontWeight: 600, color: "#424242" }}
              >
                Customer Details
              </Typography>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 12 }}>
                  <Card
                    variant="outlined"
                    sx={{
                      borderRadius: 2,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="subtitle2"
                        color="warning"
                        gutterBottom
                        sx={{ fontWeight: 600, mb: 2 }}
                      >
                        Personal Information
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <TextField
                            fullWidth
                            name="name"
                            label="Full Name"
                            required
                            value={formInfo.name}
                            onChange={(e) =>
                              setFormInfo({ ...formInfo, name: e.target.value })
                            }
                            variant="outlined"
                            sx={{ mb: 2 }}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <PersonIcon color="action" />
                                </InputAdornment>
                              ),
                            }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <TextField
                            fullWidth
                            name="phone"
                            label="Contact Number"
                            required
                            type="tel"
                            value={formInfo.phone}
                            onChange={(e) =>
                              setFormInfo({
                                ...formInfo,
                                phone: e.target.value,
                              })
                            }
                            variant="outlined"
                            sx={{ mb: 2 }}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <PhoneIcon color="action" />
                                </InputAdornment>
                              ),
                            }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <TextField
                            fullWidth
                            name="email"
                            label="Email Address"
                            required
                            type="email"
                            value={formInfo.email}
                            onChange={(e) =>
                              setFormInfo({
                                ...formInfo,
                                email: e.target.value,
                              })
                            }
                            variant="outlined"
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <EmailIcon color="action" />
                                </InputAdornment>
                              ),
                            }}
                          />
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 12 }}>
                  <Card
                    variant="outlined"
                    sx={{
                      borderRadius: 2,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="subtitle2"
                        color="warning"
                        gutterBottom
                        sx={{ fontWeight: 600, mb: 2 }}
                      >
                        Shipping Information
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <TextField
                            fullWidth
                            name="location"
                            label="Location"
                            required
                            value={formInfo.location}
                            onChange={(e) =>
                              setFormInfo({
                                ...formInfo,
                                location: e.target.value,
                              })
                            }
                            variant="outlined"
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <LocationOnIcon color="action" />
                                </InputAdornment>
                              ),
                            }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <TextField
                            fullWidth
                            name="city"
                            label="City"
                            required
                            value={formInfo.city}
                            onChange={(e) =>
                              setFormInfo({ ...formInfo, city: e.target.value })
                            }
                            variant="outlined"
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 4 }}>
                          <TextField
                            fullWidth
                            name="pinCode"
                            label="Pin Code"
                            required
                            value={formInfo.pinCode}
                            onChange={(e) =>
                              setFormInfo({
                                ...formInfo,
                                pinCode: e.target.value,
                              })
                            }
                            variant="outlined"
                            sx={{ mb: 2 }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <TextField
                            fullWidth
                            name="address"
                            label="Address"
                            multiline
                            rows={2}
                            required
                            value={formInfo.address}
                            onChange={(e) =>
                              setFormInfo({
                                ...formInfo,
                                address: e.target.value,
                              })
                            }
                            variant="outlined"
                            sx={{ mb: 2 }}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment
                                  position="start"
                                  sx={{ alignSelf: "flex-start", mt: 1 }}
                                >
                                  <HomeIcon color="action" />
                                </InputAdornment>
                              ),
                            }}
                          />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <TextField
                            fullWidth
                            name="note"
                            label="Order Note (optional)"
                            multiline
                            rows={2}
                            value={formInfo.note}
                            onChange={(e) =>
                              setFormInfo({ ...formInfo, note: e.target.value })
                            }
                            variant="outlined"
                            InputProps={{
                              startAdornment: (
                                <InputAdornment
                                  position="start"
                                  sx={{ alignSelf: "flex-start", mt: 1 }}
                                >
                                  <NoteIcon color="action" />
                                </InputAdornment>
                              ),
                            }}
                          />
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Fade>
        );
      case 2:
        return (
          <Fade in={activeStep === 2}>
            <Box sx={{ p: 2 }}>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ fontWeight: 600, color: "#424242" }}
              >
                Payment Method
              </Typography>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Card
                    variant="outlined"
                    sx={{
                      borderRadius: 2,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}
                  >
                    <CardContent>
                      <FormControl component="fieldset" fullWidth>
                        <Typography
                          variant="subtitle2"
                          color="warning"
                          gutterBottom
                          sx={{ fontWeight: 600, mb: 2 }}
                        >
                          Select Payment Option
                        </Typography>
                        <RadioGroup
                          name="paymentMethod"
                          value={formInfo.paymentMethod}
                          onChange={(e) =>
                            setFormInfo({
                              ...formInfo,
                              paymentMethod: e.target.value,
                            })
                          }
                        >
                          <Paper
                            variant="outlined"
                            sx={{
                              p: 2,
                              mb: 2,
                              borderRadius: 2,
                              border:
                                formInfo.paymentMethod === "cod"
                                  ? "2px solid #fbbf24"
                                  : "1px solid #e0e0e0",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                              "&:hover": {
                                borderColor: "rgb(244, 186, 41)",
                                boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                              },
                            }}
                            onClick={() =>
                              setFormInfo({ ...formInfo, paymentMethod: "cod" })
                            }
                          >
                            <FormControlLabel
                              value="cod"
                              color="warning"
                              control={<Radio color="warning" />}
                              label={
                                <Box
                                  sx={{ display: "flex", alignItems: "center" }}
                                >
                                  <LocalShippingIcon
                                    sx={{ mr: 1, color: "#666" }}
                                  />
                                  <Typography variant="subtitle1">
                                    Cash on Delivery
                                  </Typography>
                                </Box>
                              }
                            />
                            {formInfo.paymentMethod === "cod" && (
                              <Typography
                                mt={1}
                                color="text.secondary"
                                variant="body2"
                                sx={{ pl: 4 }}
                              >
                                Pay in cash when your order is delivered.
                              </Typography>
                            )}
                          </Paper>

                          <Paper
                            variant="outlined"
                            sx={{
                              p: 2,
                              borderRadius: 2,
                              border:
                                formInfo.paymentMethod === "upi"
                                  ? "2px solid #fbbf24"
                                  : "1px solid #e0e0e0",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                              "&:hover": {
                                borderColor: "rgb(244, 186, 41)",
                                boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
                              },
                            }}
                            onClick={() =>
                              setFormInfo({ ...formInfo, paymentMethod: "upi" })
                            }
                          >
                            <FormControlLabel
                              value="upi"
                              control={<Radio color="warning" />}
                              label={
                                <Box
                                  sx={{ display: "flex", alignItems: "center" }}
                                >
                                  <PaymentIcon sx={{ mr: 1, color: "#666" }} />
                                  <Typography variant="subtitle1">
                                    UPI Payment
                                  </Typography>
                                </Box>
                              }
                            />
                            {formInfo.paymentMethod === "upi" && (
                              <Box mt={2} sx={{ pl: 4, textAlign: "center" }}>
                                <Typography
                                  color="text.secondary"
                                  variant="body2"
                                  mb={2}
                                >
                                  Scan the QR code to pay
                                </Typography>
                                <Paper
                                  elevation={0}
                                  sx={{
                                    display: "inline-block",
                                    p: 2,
                                    bgcolor: "#f5f5f5",
                                    borderRadius: 2,
                                  }}
                                >
                                  <img
                                    src="https://storage.googleapis.com/dara-c1b52.appspot.com/daras_ai/media/a3202e58-17ef-11ee-9a70-8e93953183bb/cleaned_qr.png"
                                    alt="UPI QR"
                                    style={{ width: 180, height: 180 }}
                                  />
                                </Paper>

                                {/* Transaction ID input */}
                                <TextField
                                  label="UPI Transaction ID"
                                  variant="outlined"
                                  size="small"
                                  fullWidth
                                  required
                                  sx={{ mt: 2 }}
                                  value={formInfo.transactionId}
                                  onChange={(e) =>
                                    setFormInfo({
                                      ...formInfo,
                                      transactionId: e.target.value,
                                    })
                                  }
                                />
                              </Box>
                            )}
                          </Paper>
                        </RadioGroup>
                      </FormControl>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid size={{ xs: 12, sm: 8 }}>
                  <Card
                    variant="outlined"
                    sx={{
                      borderRadius: 2,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}
                  >
                    <CardContent>
                      <Typography
                        variant="subtitle2"
                        color="warning"
                        gutterBottom
                        sx={{ fontWeight: 600, mb: 2 }}
                      >
                        Order Summary
                      </Typography>

                      <Box
                        sx={{
                          bgcolor: "#f5f5f5",
                          p: 2,
                          borderRadius: 1,
                          mb: 2,
                        }}
                      >
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          sx={{ mb: 1 }}
                        >
                          <Typography variant="body2">
                            Items ({totalItems})
                          </Typography>
                          <Typography variant="body2">
                            ₹{totalAmount}
                          </Typography>
                        </Box>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          sx={{ mb: 1 }}
                        >
                          <Typography variant="body2">Shipping</Typography>
                          <Typography variant="body2">Free</Typography>
                        </Box>
                        <Box
                          display="flex"
                          justifyContent="space-between"
                          sx={{ mb: 1 }}
                        >
                          <Typography variant="body2">Tax</Typography>
                          <Typography variant="body2">Included</Typography>
                        </Box>
                        <Divider sx={{ my: 1 }} />
                        <Box display="flex" justifyContent="space-between">
                          <Typography variant="subtitle1" fontWeight="bold">
                            Total
                          </Typography>
                          <Typography
                            variant="subtitle1"
                            fontWeight="bold"
                            color="warning"
                          >
                            ₹{totalAmount}
                          </Typography>
                        </Box>
                      </Box>

                      <Alert severity="warning" sx={{ mb: 2 }}>
                        Your order will be processed and shipped within 24 hours
                        of payment confirmation.
                      </Alert>

                      <Alert severity="success" sx={{ mb: 2 }}>
                        Free shipping
                      </Alert>

                      <Box sx={{ textAlign: "center", mt: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          By placing this order, you agree to our Terms of
                          Service and Privacy Policy
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          </Fade>
        );
      default:
        return "Unknown step";
    }
  };

  return (
    <React.Fragment>
      <Button
        variant="contained"
        fullWidth
        sx={{
          mt: 3,
          py: 1.5,
          borderRadius: 2,
          fontWeight: 600,
          textTransform: "none",
          backgroundColor: "#fbbf24",
          boxShadow: "0 4px 12px rgba(25, 118, 210, 0.2)",
          "&:hover": {
            backgroundColor: "#fbbf24",
            boxShadow: "0 6px 14px rgba(25, 118, 210, 0.3)",
          },
        }}
        disabled={productsInCart?.length === 0}
        onClick={handleClickOpen}
        startIcon={
          <Badge badgeContent={totalItems} color="error" max={99}>
            <ShoppingCartIcon />
          </Badge>
        }
      >
        Proceed to Checkout
      </Button>

      <Dialog
        fullScreen
        open={open}
        onClose={handleClose}
        TransitionComponent={Transition}
      >
        <AppBar sx={{ position: "relative", backgroundColor: "#fbbf24" }}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              onClick={handleClose}
              aria-label="close"
            >
              <CloseIcon />
            </IconButton>
            <Typography sx={{ ml: 2, flex: 1, fontWeight: 600 }} variant="h6">
              Checkout
            </Typography>
            {activeStep === steps.length - 1 ? (
              <Button
                color="warning"
                onClick={handleSubmit}
                disabled={!isStepValid(activeStep)}
                startIcon={<CheckCircleIcon color="warning" disabled />}
                sx={{
                  bgcolor: "white",
                  //   color: "#1976d2",
                  px: 3,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
                  "&:disabled": { bgcolor: "rgba(255,255,255,0.5)" },
                }}
              >
                Complete Order
              </Button>
            ) : (
              <Button
                color="inherit"
                onClick={handleNext}
                disabled={!isStepValid(activeStep)}
              >
                Next
              </Button>
            )}
          </Toolbar>
        </AppBar>

        <Box sx={{ bgcolor: "#f9f9f9", minHeight: "100vh" }}>
          <Stepper
            activeStep={activeStep}
            alternativeLabel
            sx={{
              pt: 3,
              pb: 2,
              px: 2,
              bgcolor: "white",
              borderBottom: "1px solid #eaeaea",
              boxShadow: "0 2px 6px rgba(0,0,0,0.03)",
            }}
          >
            {steps.map((label, index) => {
              const stepProps = {};
              const labelProps = {};

              return (
                <Step key={label} {...stepProps}>
                  <StepLabel color="warning" {...labelProps}>
                    {label}
                  </StepLabel>
                </Step>
              );
            })}
          </Stepper>

          {getStepContent(activeStep)}

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              p: 3,
              mt: 2,
            }}
          >
            <Button
              color="inherit"
              onClick={handleBack}
              disabled={activeStep === 0}
              variant="outlined"
              sx={{ borderRadius: 2 }}
            >
              Back
            </Button>
            <Button
              variant="contained"
              color="warning"
              onClick={
                activeStep === steps.length - 1 ? handleSubmit : handleNext
              }
              disabled={!isStepValid(activeStep)}
              sx={{ borderRadius: 2, textTransform: "none", px: 4 }}
            >
              {activeStep === steps.length - 1 ? "Place Order" : "Continue"}
            </Button>
          </Box>
        </Box>
      </Dialog>
    </React.Fragment>
  );
}
