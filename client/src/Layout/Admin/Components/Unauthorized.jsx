import React from "react";
import { Box, Typography, Button, Container, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import picture from "../../../assets/unauthorized.jpg";
const Unauthorized = () => {
  const navigate = useNavigate();

  const handleLoginRedirect = () => {
    navigate("/login");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Paper elevation={0} sx={{ p: 4, textAlign: "center" }}>
        {/* Vector illustration */}
        <Box
          component="img"
          src={picture}
          alt="Unauthorized Access"
          sx={{ height: 200, mb: 3 }}
        />
        <Typography
          variant="h4"
          fontWeight={900}
          gutterBottom
          color="error"
          sx={{ textShadow: "5px 5px 5px grey" }}
        >
          401 - Unauthorized
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          You do not have access to view this page.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={handleLoginRedirect}
        >
          Go to Login
        </Button>
      </Paper>
    </Container>
  );
};

export default Unauthorized;
