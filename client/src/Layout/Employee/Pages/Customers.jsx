import { Box, Button, Container, Paper, TextField } from "@mui/material";
import React from "react";
import PageBanner from "../Components/PageBanner";
import CustomerTable from "../Components/CustomerTable";
import { useContext } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Employee } from "../Context/EmployeeContext";

export default function Customers() {
  const { getUsers, userAccounts } = useContext(Employee);
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    getUsers("customer");
  }, []);
  //   console.log(userAccounts);
  const filteredAccounts =
    searchTerm != ""
      ? userAccounts?.filter((item) =>
          item?.name.toLowerCase().includes(searchTerm?.toLowerCase())
        )
      : userAccounts;
  return (
    <div>
      <Box sx={{ minHeight: "91vh" }}>
        <Box sx={{ backgroundColor: "white", py: 3 }}>
          <Container maxWidth="xl">
            <PageBanner
              firstTitle={"Home"}
              secondTitle={"Customers"}
              secondTitleLink={"/employee/customers"}
            />
          </Container>
        </Box>
        <Box sx={{ py: 3 }}>
          <Container maxWidth="xl">
            <Box
              sx={{
                py: 2,
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 1,
              }}
            >
              <TextField
                size="small"
                label="Search Customer"
                placeholder="search customer by name"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button
                variant="contained"
                component={Link}
                to={"/employee/new-user"}
                color="warning"
              >
                Add New
              </Button>
            </Box>
            <CustomerTable userAccounts={filteredAccounts} />
          </Container>
        </Box>
      </Box>
    </div>
  );
}
