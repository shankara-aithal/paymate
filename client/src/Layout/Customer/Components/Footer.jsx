import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Stack,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SecurityIcon from "@mui/icons-material/Security";
import StoreIcon from "@mui/icons-material/Store";
import RoomIcon from "@mui/icons-material/Room";
import RedeemIcon from "@mui/icons-material/Redeem";
import { Link } from "react-router-dom";
import logo from "../../../assets/logo_final.png";


const Footer = () => {
  return (
    <Box sx={{ bgcolor: "#f9f9f9", color: "#333", mt: 8 }}>
      {/* Top Features */}
      <Box sx={{ py: 4, borderBottom: "1px solid #ddd" }}>
        <Container maxWidth="xl">
          <Grid container spacing={3} justifyContent="center">
            {[
              {
                icon: <LocalShippingIcon />,
                title: "Free delivery",
                desc: "Enjoy fast and free delivery on all eligible orders.",
              },
              {
                icon: <SecurityIcon />,
                title: "100% secure payment",
                desc: "Shop confidently with our encrypted and safe payment system.",
              },
              {
                icon: <StoreIcon />,
                title: "Quality guarantee",
                desc: "We ensure all products meet our highest quality standards.",
              },
              {
                icon: <RoomIcon />,
                title: "Guaranteed savings",
                desc: "Get the best deals and prices, every single day.",
              },
              {
                icon: <RedeemIcon />,
                title: "Daily offers",
                desc: "Discover new discounts and limited-time promotions daily.",
              },
            ].map((item, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }} key={index}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  {item.icon}
                  <Box>
                    <Typography fontWeight="bold">{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.desc}
                    </Typography>
                  </Box>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Main Footer Content */}
      <Box sx={{ py: 6 }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            {/* Logo and Social Icons */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Box mb={2}>
                <img
                  src={logo}
                  alt="logo"
                  style={{ width: "180px", maxWidth: "190%" }}
                />
                <Typography variant="body2" color="text.secondary" mt={1}>
                  PayMate makes billing simple, secure and efficient for businesses and customers.
                </Typography>
              </Box>
              <Stack direction="row" spacing={1}>
                {[FacebookIcon, TwitterIcon, YouTubeIcon, InstagramIcon].map(
                  (Icon, i) => (
                    <IconButton key={i} sx={{ p: 1 }}>
                      <Icon />
                    </IconButton>
                  )
                )}
              </Stack>
            </Grid>

            {/* Link Columns */}
            {[
              {
                title: "Quick Links",
                links: ["Home", "About us", "Products", "Contact Us"],
              },
              {
                title: "Customer Service",
                links: [
                  "FAQ",
                  "Contact",
                  "Privacy Policy",
                  "Returns & Refunds",
                  "Cookie Guidelines",
                  "Delivery Information",
                ],
              },
              {
                title: "Information",
                links: [
                  "Blog",
                  "Terms & Conditions",
                  "Shipping Info",
                  "Careers",
                ],
              },
            ].map((section, index) => (
              <Grid key={index} sx={{ px: 2 }} size={{ xs: 2 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {section.title}
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  {section.links.map((link, idx) => (
                    <Link
                      key={idx}
                      to="/"
                      style={{
                        marginBottom: "6px",
                        textDecoration: "none",
                        color: "#666",
                        fontSize: "14px",
                      }}
                    >
                      {link}
                    </Link>
                  ))}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Bottom Footer */}
      <Box sx={{ bgcolor: "#fff", py: 3, border: "1px solid #ddd" }}>
        <Container maxWidth="xl">
          <Grid container justifyContent="center">
            <Typography variant="body2" color="text.secondary" align="center">
              © 2025 PayMate. All rights reserved.
            </Typography>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Footer;
