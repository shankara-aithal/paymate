import { Box, Breadcrumbs, Typography, Paper, useTheme } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";

export default function PageBanner({ firstTitle, firstLink, mainTitle }) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        height: "30vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, rgba(200,200,200,0.25), rgba(255,255,255,0.2))",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Glass-like Breadcrumb Container */}
      <Paper
        elevation={3}
        sx={{
          px: 4,
          py: 2,
          borderRadius: 3,
          backdropFilter: "blur(15px)",
          backgroundColor: "rgba(255, 255, 255, 0.5)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          animation: "fadeInUp 0.6s ease-out",
          zIndex: 2,
        }}
      >
        <Breadcrumbs
          separator="›"
          aria-label="breadcrumb"
          sx={{
            fontSize: { xs: "16px", md: "20px" },
            fontWeight: 500,
            color: theme.palette.text.primary,
          }}
        >
          <Link
            to={firstLink}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              textDecoration: "none",
              color: theme.palette.grey[800],
              fontWeight: 600,
              transition: "color 0.3s",
            }}
            onMouseOver={(e) => (e.target.style.color = "#555")}
            onMouseOut={(e) => (e.target.style.color = theme.palette.grey[800])}
          >
            <HomeIcon sx={{ fontSize: 20 }} />
            {firstTitle}
          </Link>
          <Typography
            sx={{
              color: theme.palette.grey[600],
              fontWeight: 600,
              letterSpacing: "0.5px",
            }}
          >
            {mainTitle}
          </Typography>
        </Breadcrumbs>
      </Paper>

      {/* Decorative Smoky Circles */}
      <Box
        sx={{
          position: "absolute",
          top: "-60px",
          left: "-60px",
          width: "220px",
          height: "220px",
          background: "radial-gradient(circle, rgba(240,240,240,0.3), transparent)",
          borderRadius: "50%",
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "-60px",
          right: "-60px",
          width: "240px",
          height: "240px",
          background: "radial-gradient(circle, rgba(220,220,220,0.2), transparent)",
          borderRadius: "50%",
          zIndex: 0,
        }}
      />

      {/* Fade Animation */}
      <style>
        {`
          @keyframes fadeInUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </Box>
  );
}
