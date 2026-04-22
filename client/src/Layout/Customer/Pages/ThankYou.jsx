import * as React from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Divider,
  Chip,
  Paper,
  Grid,
  Container,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from "@mui/material";
import { keyframes } from "@mui/system";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import HomeIcon from "@mui/icons-material/Home";
import ReceiptIcon from "@mui/icons-material/Receipt";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import EmailIcon from "@mui/icons-material/Email";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PrintIcon from "@mui/icons-material/Print";
import ShareIcon from "@mui/icons-material/Share";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Creating animations with pure CSS keyframes for elements without Framer Motion
const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const slideUp = keyframes`
  from {
    transform: translateY(30px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(25, 118, 210, 0.7);
  }
  
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 10px rgba(25, 118, 210, 0);
  }
  
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(25, 118, 210, 0);
  }
`;

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
  60% {
    transform: translateY(-10px);
  }
`;

const CheckmarkAnimation = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mb: 4,
        mt: 2,
      }}
    >
      <Box
        sx={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          backgroundColor: "#e8f5e9",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          animation: `${pulse} 2s infinite`,
        }}
      >
        <CheckCircleIcon
          sx={{
            fontSize: 70,
            color: "#2e7d32",
            animation: `${bounce} 2s ease 0.5s`,
          }}
        />
      </Box>
    </Box>
  );
};

// Function to generate a random order ID
const generateOrderId = () => {
  return "ORD-" + Math.random().toString(36).substring(2, 10).toUpperCase();
};

// Function to format delivery date (3-5 days from now)
const getDeliveryDate = () => {
  const today = new Date();
  const deliveryDate = new Date(today);
  deliveryDate.setDate(today.getDate() + Math.floor(Math.random() * 2) + 3); // Random between 3-5 days
  return deliveryDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
};

export default function OrderSuccess({ orderDetails = {} }) {
  // Default values if not provided
  const order = {
    id: orderDetails.id || generateOrderId(),
    date: orderDetails.date || new Date().toLocaleDateString(),
    deliveryDate: orderDetails.deliveryDate || getDeliveryDate(),
    totalAmount: orderDetails.totalAmount || 1299,
    paymentMethod: orderDetails.paymentMethod || "Cash on Delivery",
    items: orderDetails.items || [
      {
        id: 1,
        title: "Premium Headphones",
        price: 899,
        quantity: 1,
        image: "/api/placeholder/80/80",
      },
      {
        id: 2,
        title: "Wireless Charger",
        price: 400,
        quantity: 1,
        image: "/api/placeholder/80/80",
      },
    ],
    shippingAddress: orderDetails.shippingAddress || {
      name: "Alex Johnson",
      address: "123 Main Street, Apt 4B",
      city: "Mumbai",
      pincode: "400001",
      phone: "+91 98765 43210",
    },
  };

  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  const shareOrder = () => {
    console.log("Share order functionality would go here");
    // Implementation for sharing order details
  };

  const printReceipt = () => {
    console.log("Print functionality would go here");
    window.print();
  };

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Box
          sx={{
            textAlign: "center",
            mb: 4,
          }}
        >
          <CheckmarkAnimation />
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 700,
              color: "#2e7d32",
              animation: `${fadeIn} 1s ease-in`,
            }}
          >
            Order Placed Successfully!
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "text.secondary",
              animation: `${slideUp} 1s ease-in 0.3s both`,
              mb: 2,
            }}
          >
            Thank you for your purchase. Your order has been confirmed!
          </Typography>
          <Chip
            label={"View Orders"}
            component={Link}
            to={"/orders"}
            color="warning"
            sx={{
              fontSize: "1rem",
              py: 2,
              px: 1,
              animation: `${fadeIn} 1s ease-in 0.6s both`,
              cursor: "pointer",
            }}
          />
        </Box>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Grid container spacing={3}>
          {/* Confetti Effect */}
          <Box
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 3, times: [0, 0.5, 1] }}
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
              background:
                "radial-gradient(circle, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 70%, rgba(255,255,255,1) 100%)",
            }}
          >
            {Array.from({ length: 50 }).map((_, i) => (
              <Box
                component={motion.div}
                key={i}
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: -20,
                  rotate: Math.random() * 360,
                  opacity: 1,
                }}
                animate={{
                  y: window.innerHeight + 20,
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  delay: Math.random() * 2,
                  ease: "easeOut",
                }}
                sx={{
                  position: "absolute",
                  width: Math.random() * 12 + 8,
                  height: Math.random() * 12 + 8,
                  backgroundColor: [
                    "#1976d2",
                    "#2e7d32",
                    "#ed6c02",
                    "#9c27b0",
                    "#d32f2f",
                  ][Math.floor(Math.random() * 5)],
                  borderRadius: Math.random() > 0.5 ? "50%" : "0",
                }}
              />
            ))}
          </Box>
        </Grid>
      </motion.div>
    </Container>
  );
}
