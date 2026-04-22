import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import bg from "../../../Assets/auth.webp";
import { Customer } from "../Context/CustomerContext";
import { useContext } from "react";
export default function SignIn() {
  const { Login, state } = useContext(Customer);
  let navigate = useNavigate();
  const [formInfo, setFormInfo] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    Login(formInfo);
    setFormInfo({
      email: "",
      password: "",
    });
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #fff1cd, #ffed9c)",
      }}
    >
      <Paper
        sx={{
          width: "900px",
          display: "flex",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.2)",
        }}
        elevation={5}
      >
        {/* Left Side - Vector Image */}
        <Box
          sx={{
            width: "45%",
            backgroundColor: "#fbbf24",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 2,
          }}
        >
          <img
            src={bg}
            // src="https://cdni.iconscout.com/illustration/premium/thumb/login-3305943-2757111.png" // Use your vector here
            alt="Sign In"
            style={{ width: "100%", height: "auto" }}
          />
        </Box>

        {/* Right Side - Form */}
        <Box sx={{ width: "55%", p: 4, textAlign: "center" }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: "700", fontFamily: "Poppins", color: "#fbbf24" }}
          >
            Sign In
          </Typography>
          <Box component={"form"} onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <TextField
              color="warning"
              placeholder="Enter email address"
              label="Email ID"
              fullWidth
              type="email"
              name="email"
              value={formInfo?.email}
              onChange={(e) =>
                setFormInfo({ ...formInfo, [e.target.name]: e.target.value })
              }
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": { borderRadius: "8px" },
              }}
              required
            />
            <TextField
              color="warning"
              placeholder="Enter password"
              label="Password"
              fullWidth
              type="password"
              name="password"
              value={formInfo?.password}
              onChange={(e) =>
                setFormInfo({ ...formInfo, [e.target.name]: e.target.value })
              }
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": { borderRadius: "8px" },
              }}
              required
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                p: 1.5,
                fontSize: "1rem",
                borderRadius: "8px",
                fontWeight: "bold",
                textTransform: "none",
                background: "linear-gradient(135deg, #c79104, #fbbf24)",
                transition: "0.9s ease-in-out",
                "&:hover": {
                  background: "linear-gradient(135deg, #fbbf24, #c79104)",
                  // transform: "scale(1.05)",
                },
              }}
            >
              Sign In
            </Button>
            <Typography sx={{ mt: 2, fontSize: "0.9rem", color: "#555" }}>
              Don't have an account?{" "}
              <Link
                to={"/register"}
                style={{
                  color: "#fbbf24",
                  fontWeight: "bold",
                  textDecoration: "none",
                }}
              >
                Register here
              </Link>
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
