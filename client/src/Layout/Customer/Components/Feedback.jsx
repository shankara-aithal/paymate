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
  TextField,
  Rating,
  Alert,
} from "@mui/material";
import {
  Close as CloseIcon,
  Receipt as ReceiptIcon,
} from "@mui/icons-material";
import { useContext } from "react";
import { Customer } from "../Context/CustomerContext";

export default function Feedback({ order }) {
  const { updateOrder } = useContext(Customer);
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(3);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const handleOpen = () => {
    setOpen(true);
    setRating(3);
    setFeedback("");
    setError("");
  };

  const handleClose = () => setOpen(false);

  const handleSubmit = () => {
    if (!rating) {
      setError("Please provide a rating before submitting.");
      return;
    }

    setError("");

    // Simulate submission
    updateOrder(order?._id, { rating, feedback });

    // Close modal after submission
    setOpen(false);
    // You can send to server via API here
  };

  const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "95%", sm: "90%", md: "60%", lg: "50%" },
    maxHeight: "95vh",
    overflowY: "auto",
    bgcolor: "background.paper",
    boxShadow: 24,
    borderRadius: 2,
  };

  return (
    <>
      <Tooltip title="Give Feedback" arrow>
        <Button
          color="warning"
          size="small"
          onClick={handleOpen}
          variant={open ? "contained" : "outlined"}
          endIcon={<ReceiptIcon />}
          sx={{
            borderRadius: 6,
            px: 2,
          }}
        >
          Feedback
        </Button>
      </Tooltip>

      <Modal open={open} onClose={handleClose}>
        <Paper sx={modalStyle}>
          {/* Header */}
          <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography variant="h6" fontWeight="bold" color="primary">
                Submit your feedback
              </Typography>
              <IconButton onClick={handleClose} size="small">
                <CloseIcon />
              </IconButton>
            </Stack>
          </Box>

          <Box sx={{ p: 3 }}>
            <Grid container spacing={2}>
              {/* Rating */}
              <Grid
                size={{ xs: 12 }}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "column",
                }}
              >
                <Typography variant="subtitle1">
                  Rate your experience:
                </Typography>
                <Rating
                  size="large"
                  precision={0.5}
                  value={rating}
                  onChange={(e, newValue) => setRating(newValue)}
                />
              </Grid>

              {/* Feedback */}
              <Grid size={{ xs: 12 }}>
                <TextField
                  multiline
                  rows={3}
                  label="Feedback"
                  placeholder="Type your feedback here..."
                  fullWidth
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />
              </Grid>

              {/* Error Alert */}
              {error && (
                <Grid size={{ xs: 12 }}>
                  <Alert severity="error">{error}</Alert>
                </Grid>
              )}

              {/* Submit */}
              <Grid
                size={{ xs: 12 }}
                sx={{ display: "flex", justifyContent: "flex-end" }}
              >
                <Button variant="contained" onClick={handleSubmit}>
                  Submit
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Modal>
    </>
  );
}
