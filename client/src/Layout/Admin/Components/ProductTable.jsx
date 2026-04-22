import React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import moment from "moment";
import { Avatar, Box, Button, TextField, Typography } from "@mui/material";
import { useContext } from "react";
import { Admin } from "../Context/AdminContext";
import { useState } from "react";
import ProductForm from "./ProductForm";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#fbbf24",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));
export default function ProductTable({ allProducts }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { UpdateProduct, DeleteProduct, host } = useContext(Admin);
  const handleClick = (id, status) => {
    var finalStatus;
    if (status == "Available") {
      finalStatus = "Unavailable";
    } else {
      finalStatus = "Available";
    }
    UpdateProduct(id, { status: finalStatus });
  };
  const handleDelete = (id) => {
    DeleteProduct(id);
  };
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>SN</StyledTableCell>
            <StyledTableCell>Date</StyledTableCell>
            <StyledTableCell colSpan={2}>Product</StyledTableCell>
            {/* <StyledTableCell>Category</StyledTableCell> */}
            <StyledTableCell>Price</StyledTableCell>
            <StyledTableCell>Description</StyledTableCell>
            <StyledTableCell>Status</StyledTableCell>
            <StyledTableCell>Actions</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {allProducts?.length > 0 ? (
            allProducts?.map((row, index) => (
              <StyledTableRow key={index}>
                <StyledTableCell component="th" scope="row">
                  {index + 1}
                </StyledTableCell>
                <StyledTableCell>
                  {moment(row?.createdAt).format("DD-MM-YYYY")}
                </StyledTableCell>
                <StyledTableCell>
                  <Avatar
                    variant="square"
                    src={`${host}/uploads/picture/${row?.picture}`}
                    sx={{ width: 100, height: 100 }}
                  />
                </StyledTableCell>
                <StyledTableCell>
                  <Typography variant="subtitle2">
                    {row?.title?.length > 20
                      ? `${row.title.slice(0, 20)}...`
                      : row.title}
                  </Typography>
                  <Typography variant="caption">
                    {row?.category?.title}
                  </Typography>
                </StyledTableCell>
                {/* <StyledTableCell></StyledTableCell> */}
                <StyledTableCell>
                  {row?.price}/{row?.unitOfMeasure}
                </StyledTableCell>
                <StyledTableCell>
                  <TextField
                    multiline
                    rows={2}
                    fullWidth
                    value={row?.description}
                    disabled
                  />
                </StyledTableCell>
                <StyledTableCell>{row?.status}</StyledTableCell>
                <StyledTableCell>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "center",
                      gap: 1,
                      flexDirection: "column",
                    }}
                  >
                    <Button
                      fullWidth
                      onClick={() => handleClick(row?._id, row?.status)}
                      color={row?.status == "Available" ? "warning" : "success"}
                      variant="contained"
                    >
                      {row?.status == "Available" ? "Unavailable" : "Available"}
                    </Button>
                    <Box sx={{ width: "100%" }}>
                      <ProductForm update={true} selectedProduct={row} />
                    </Box>
                    <Button
                      fullWidth
                      onClick={() => handleDelete(row?._id)}
                      color="error"
                      variant="contained"
                    >
                      Delete
                    </Button>
                  </Box>
                </StyledTableCell>
              </StyledTableRow>
            ))
          ) : (
            <StyledTableRow>
              <StyledTableCell colSpan={9} align="center">
                no products found!
              </StyledTableCell>
            </StyledTableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
