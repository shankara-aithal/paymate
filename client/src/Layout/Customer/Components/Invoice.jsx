import html2pdf from "html2pdf.js";
import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  IconButton,
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import {
  Close as CloseIcon,
  Receipt as ReceiptIcon,
  Print as PrintIcon,
  Download as DownloadIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Payment as PaymentIcon,
  LocalShipping as ShippingIcon,
} from "@mui/icons-material";
import moment from "moment";
import { useRef } from "react";

export default function Invoice({ order }) {
  const printSection = useRef();
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "95%", sm: "90%", md: "80%", lg: "70%" },
    maxHeight: "95vh",
    overflowY: "auto",
    bgcolor: "background.paper",
    boxShadow: 24,
    borderRadius: 2,
  };

  const numberToWords = (num) => {
    const a = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];
    const b = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety",
    ];

    if (num === 0) return "Zero Rupees Only";

    const inWords = (n) => {
      if (n < 20) return a[n];
      if (n < 100)
        return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
      if (n < 1000)
        return (
          a[Math.floor(n / 100)] +
          " Hundred" +
          (n % 100 ? " and " + inWords(n % 100) : "")
        );
      if (n < 100000)
        return (
          inWords(Math.floor(n / 1000)) +
          " Thousand" +
          (n % 1000 ? " " + inWords(n % 1000) : "")
        );
      if (n < 10000000)
        return (
          inWords(Math.floor(n / 100000)) +
          " Lakh" +
          (n % 100000 ? " " + inWords(n % 100000) : "")
        );
      return (
        inWords(Math.floor(n / 10000000)) +
        " Crore" +
        (n % 10000000 ? " " + inWords(n % 10000000) : "")
      );
    };

    return inWords(num) + " Rupees Only";
  };

  const amount = 280;
  const taxRate = 0.18; // 18% GST
  const subtotal = order?.products?.reduce(
    (acc, total) => (acc += +total?.price * total?.quantity),
    0
  );
  var taxCollected = subtotal * taxRate;
  const taxAmount = amount - subtotal;

  const handlePrint = () => {
    window.print();
  };
  const handleDownload = () => {
    const element = document.getElementById("print-section");

    if (element) {
      const opt = {
        // margin: 0.5,
        filename: "invoice.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      };

      html2pdf().set(opt).from(element).save();
    } else {
      alert("Invoice content not found!");
    }
  };

  return (
    <>
      <Tooltip title="View Invoice" arrow>
        <Button
          color="primary"
          size="small"
          onClick={handleOpen}
          variant={open ? "contained" : "outlined"}
          //   sx={{
          //     bgcolor: "primary.main",
          //     color: "white",
          //     "&:hover": { bgcolor: "primary.dark" },
          //   }}
          endIcon={<ReceiptIcon />}
          sx={{
            borderRadius: 6,
            px: 2,
          }}
        >
          Invoice
        </Button>
      </Tooltip>

      <Modal open={open} onClose={handleClose}>
        <Paper sx={modalStyle}>
          {/* Header with Actions */}
          <Box
            sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}
            id="modal-header"
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography variant="h5" fontWeight="bold" color="primary">
                TAX INVOICE
              </Typography>
              <Stack direction="row" spacing={1}>
                <IconButton onClick={handlePrint} size="small">
                  <PrintIcon />
                </IconButton>

                <IconButton onClick={handleDownload} size="small">
                  <DownloadIcon />
                </IconButton>

                <IconButton onClick={handleClose} size="small">
                  <CloseIcon />
                </IconButton>
              </Stack>
            </Stack>
          </Box>

          <Box
            sx={{ p: 1, fontSize: "10pt" }}
            ref={printSection}
            id="print-section"
          >
            {/* Company Header */}
            <Box
              sx={{ mb: 2, display: "flex", justifyContent: "space-between" }}
            >
              <Typography
                variant="h6"
                fontWeight="bold"
                color="primary"
                gutterBottom
                textTransform={"uppercase"}
              >
                Pay Mate
              </Typography>
              <Typography variant="h6" fontWeight="bold" color="primary">
                TAX INVOICE
              </Typography>
              {/* <Typography variant="body2" color="text.secondary">
                123 Business Street, City, State 12345
                <br />
                Phone: +91 12345 67890 | Email: info@company.com
                <br />
                GSTIN: 29ABCDE1234F1Z5
              </Typography> */}
            </Box>

            {/* Invoice Details & Status */}
            <Grid container spacing={3} sx={{ mb: 2, fontSize: "10pt" }}>
              <Grid size={{ xs: 12, sm: 12 }}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom color="primary">
                      Invoice Details
                    </Typography>
                    <Stack spacing={1}>
                      {/* <Box display="flex" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Invoice No:
                        </Typography>
                        <Typography variant="body2" fontWeight="medium">
                          INV-2025-001
                        </Typography>
                      </Box> */}
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Order ID:
                        </Typography>
                        <Typography variant="body2" fontWeight="medium">
                          {order._id.substring(order._id.length - 10)}
                        </Typography>
                      </Box>
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Invoice Date:
                        </Typography>
                        <Typography variant="body2" fontWeight="medium">
                          {moment(order?.createdAt).format("DD-MM-YYYY")}
                        </Typography>
                      </Box>
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Order Date:
                        </Typography>
                        <Typography variant="body2" fontWeight="medium">
                          {moment(order?.createdAt).format("DD-MM-YYYY")}
                        </Typography>
                      </Box>
                      <Box display="flex" justifyContent="space-between">
                        <Typography variant="body2" color="text.secondary">
                          Delivered:
                        </Typography>
                        <Typography variant="body2" fontWeight="medium">
                          {moment(order?.createdAt).format("DD-MM-YYYY")}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Bill To & Ship To */}
            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Card variant="outlined">
                  <CardContent sx={{ fontSize: "10pt" }}>
                    <Typography
                      variant="h6"
                      gutterBottom
                      color="primary"
                      sx={{ fontSize: "10pt" }}
                    >
                      Bill To
                    </Typography>
                    <Stack spacing={1}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <PersonIcon fontSize="small" color="action" />
                        {order?.name}
                      </Box>
                      <Box display="flex" alignItems="center" gap={1}>
                        <EmailIcon fontSize="small" color="action" />
                        <Typography variant="body2">{order?.email}</Typography>
                      </Box>
                      <Box display="flex" alignItems="center" gap={1}>
                        <PhoneIcon fontSize="small" color="action" />
                        <Typography variant="body2">{order?.phone}</Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography
                      variant="h6"
                      gutterBottom
                      color="primary"
                      sx={{ fontSize: "10pt" }}
                    >
                      {/* <LocationIcon sx={{ mr: 1, verticalAlign: "middle" }} /> */}
                      Ship To
                    </Typography>
                    <Typography variant="body2">
                      {order?.location}
                      <br />
                      {order?.city}
                      <br />
                      {order?.address}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Payment Information */}
            <Card variant="outlined" sx={{ mb: 3 }}>
              <CardContent>
                <Typography
                  variant="h6"
                  gutterBottom
                  color="primary"
                  sx={{ fontSize: "10pt" }}
                >
                  {/* <PaymentIcon sx={{ mr: 1, verticalAlign: "middle" }} /> */}
                  Payment Information
                </Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Box
                      display="flex"
                      justifyContent="space-start"
                      alignItems={"center"}
                      gap={1}
                    >
                      <Typography variant="body2" color="text.secondary">
                        Method:
                      </Typography>
                      <Typography variant="body2" fontWeight="medium">
                        {order?.paymentMethod}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Box
                      display="flex"
                      justifyContent="space-start"
                      alignItems={"center"}
                      gap={1}
                    >
                      <Typography variant="body2" color="text.secondary">
                        Status:
                      </Typography>
                      <Chip
                        sx={{ textTransform: "capitalize" }}
                        label={order?.paymentStatus}
                        color={
                          order?.paymentStatus == "paid" ? "success" : "warning"
                        }
                        size="small"
                      />
                    </Box>
                  </Grid>
                  {order?.transactionId && (
                    <Grid size={{ xs: 12, sm: 4 }}>
                      <Box
                        display="flex"
                        justifyContent="space-start"
                        alignItems={"center"}
                        gap={1}
                      >
                        <Typography variant="body2" color="text.secondary">
                          Transaction ID:
                        </Typography>
                        <Typography variant="body2" fontWeight="medium">
                          {order?.transactionId}
                        </Typography>
                      </Box>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>

            {/* Items Table */}
            <TableContainer
              component={Paper}
              variant="outlined"
              sx={{ mb: 2, fontSize: "10pt" }}
            >
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "primary.main" }}>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                      #
                    </TableCell>
                    <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                      Description
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{ color: "white", fontWeight: "bold" }}
                    >
                      Qty
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ color: "white", fontWeight: "bold" }}
                    >
                      Unit Price (₹)
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ color: "white", fontWeight: "bold" }}
                    >
                      Amount (₹)
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {order?.products?.length > 0 ? (
                    order?.products?.map((product, index) => (
                      <TableRow key={index} sx={{ fontSize: "10pt" }}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>
                          <Typography
                            sx={{ fontSize: "10pt" }}
                            variant="body2"
                            fontWeight="medium"
                          >
                            {product?.product?.title}
                          </Typography>
                          <Typography
                            sx={{ fontSize: "10pt" }}
                            variant="caption"
                            color="text.secondary"
                          >
                            {product?.product?.category?.title}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          {product?.quantity}
                        </TableCell>
                        <TableCell align="right">{product?.price}</TableCell>
                        <TableCell align="right">
                          {parseFloat(
                            product?.price * product?.quantity
                          ).toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow colSpan={4}>
                      <TableCell>no products found!</TableCell>
                    </TableRow>
                  )}

                  {/* Subtotal */}
                  <TableRow>
                    <TableCell colSpan={4} align="right">
                      <Typography variant="body2">Subtotal (₹) :</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2">
                        {parseFloat(subtotal).toFixed(2)}
                      </Typography>
                    </TableCell>
                  </TableRow>

                  {/* Tax */}
                  <TableRow>
                    <TableCell colSpan={4} align="right">
                      <Typography variant="body2">
                        GST Collected (18%):
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2">
                        {parseFloat(taxCollected)?.toFixed(2)}
                      </Typography>
                    </TableCell>
                  </TableRow>

                  {/* Total */}
                  <TableRow sx={{ bgcolor: "grey.50" }}>
                    <TableCell colSpan={4} align="right">
                      <Typography
                        sx={{ fontSize: "10pt" }}
                        variant="h6"
                        fontWeight="bold"
                      >
                        Total Amount (₹) :
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography
                        sx={{ fontSize: "10pt" }}
                        variant="h6"
                        fontWeight="bold"
                        color="primary"
                      >
                        ₹{amount}
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>

            {/* Amount in Words */}
            <Card variant="outlined" sx={{ mb: 3 }}>
              <CardContent>
                <Typography
                  sx={{ fontSize: "10pt" }}
                  variant="body2"
                  color="text.secondary"
                  gutterBottom
                >
                  Amount in Words:
                </Typography>
                <Typography
                  sx={{ fontSize: "10pt" }}
                  variant="body1"
                  fontWeight="medium"
                >
                  {numberToWords(parseFloat(subtotal).toFixed(2))}
                </Typography>
              </CardContent>
            </Card>

            {/* Terms & Conditions */}
            <Card variant="outlined">
              <CardContent>
                <Typography
                  sx={{ fontSize: "10pt" }}
                  variant="h6"
                  gutterBottom
                  color="primary"
                >
                  Terms & Conditions
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: "9pt" }}
                >
                  1. Payment is due immediately upon receipt of goods.
                  <br />
                  2. All sales are final. Returns accepted within 7 days with
                  original packaging.
                  <br />
                  3. Any disputes should be resolved within 30 days of invoice
                  date.
                  <br />
                  4. This is a computer-generated invoice and does not require a
                  physical signature.
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Paper>
      </Modal>
    </>
  );
}
