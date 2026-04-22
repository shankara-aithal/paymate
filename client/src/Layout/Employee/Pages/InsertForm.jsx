import {
  Box,
  Button,
  Container,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import PageBanner from "../Components/PageBanner";
import { useState } from "react";
import { useContext } from "react";
import { Employee } from "../Context/EmployeeContext";

export default function InsertForm() {
  const { state, Register } = useContext(Employee);
  const [formInfo, setFormInfo] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    role: "",
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    Register({ ...formInfo, role: "customer" });
  };
  return (
    <div>
      <Box sx={{ minHeight: "91vh" }}>
        <Box sx={{ backgroundColor: "white", py: 3 }}>
          <Container maxWidth="xl">
            <PageBanner
              firstTitle={"Home"}
              secondTitle={"Users"}
              secondTitleLink={"/admin/employees"}
              thirdTitle={"Insert New"}
            />
          </Container>
        </Box>
        <Box sx={{ py: 3 }}>
          <Container maxWidth="xl">
            <Paper sx={{ p: 3 }}>
              <Typography color="text.secondary" variant="body2">
                User Info
              </Typography>
              <Box
                component={"form"}
                onSubmit={handleSubmit}
                sx={{ flexGrow: 1, mt: 3 }}
              >
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      label="Enter Name"
                      placeholder="enter user name here"
                      fullWidth
                      required
                      name="name"
                      value={formInfo?.name || ""}
                      onChange={(e) => {
                        setFormInfo({
                          ...formInfo,
                          [e.target.name]: e.target.value,
                        });
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      label="Enter Contact Number"
                      placeholder="enter user contact number here"
                      fullWidth
                      type="number"
                      required
                      name="phone"
                      value={formInfo?.phone || ""}
                      onChange={(e) => {
                        setFormInfo({
                          ...formInfo,
                          [e.target.name]: e.target.value,
                        });
                      }}
                    />
                  </Grid>
                  {/* <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      select
                      label="Select User Type"
                      fullWidth
                      required
                      name="role"
                      value={formInfo?.role || ""}
                      onChange={(e) => {
                        setFormInfo({
                          ...formInfo,
                          [e.target.name]: e.target.value,
                        });
                      }}
                    >
                      <MenuItem value="employee">Employee</MenuItem>
                      <MenuItem value="customer">Customer</MenuItem>
                    </TextField>
                  </Grid> */}
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      label="Enter Email ID"
                      placeholder="enter user email address here"
                      fullWidth
                      type="email"
                      required
                      name="email"
                      value={formInfo?.email || ""}
                      onChange={(e) => {
                        setFormInfo({
                          ...formInfo,
                          [e.target.name]: e.target.value,
                        });
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      label="Enter Password"
                      placeholder="enter user password here"
                      fullWidth
                      required
                      name="password"
                      value={formInfo?.password || ""}
                      onChange={(e) => {
                        setFormInfo({
                          ...formInfo,
                          [e.target.name]: e.target.value,
                        });
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 12 }}>
                    <Button disabled={state} type="submit" variant="contained">
                      Submit
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          </Container>
        </Box>
      </Box>
    </div>
  );
}
