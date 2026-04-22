import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import moment from "moment";
import { Box, Button } from "@mui/material";
import { useContext } from "react";
import { Employee } from "../Context/EmployeeContext";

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

export default function CategoryTable({ categories }) {
  const { UpdateCategory, DeleteCategory } = useContext(Employee);
  const handleClick = (id, status) => {
    var finalStatus;
    if (status == "Available") {
      finalStatus = "Unavailable";
    } else {
      finalStatus = "Available";
    }
    UpdateCategory(id, { status: finalStatus });
  };
  const handleDelete = (id) => {
    DeleteCategory(id);
  };
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>SN</StyledTableCell>
            <StyledTableCell>Date</StyledTableCell>
            <StyledTableCell>Category</StyledTableCell>
            <StyledTableCell>Status</StyledTableCell>
            {/* <StyledTableCell>Actions</StyledTableCell> */}
          </TableRow>
        </TableHead>
        <TableBody>
          {categories?.length > 0 ? (
            categories?.map((row, index) => (
              <StyledTableRow key={index}>
                <StyledTableCell component="th" scope="row">
                  {index + 1}
                </StyledTableCell>
                <StyledTableCell>
                  {moment(row?.createdAt).format("DD-MM-YYYY")}
                </StyledTableCell>
                <StyledTableCell>{row?.title}</StyledTableCell>
                <StyledTableCell>{row?.status}</StyledTableCell>
                {/* <StyledTableCell>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Button
                      onClick={() => handleClick(row?._id, row?.status)}
                      color={row?.status == "Available" ? "error" : "info"}
                      variant="contained"
                    >
                      {row?.status == "Available" ? "Unavailable" : "Available"}
                    </Button>
                    <Button
                      onClick={() => handleDelete(row?._id)}
                      color="error"
                      variant="contained"
                    >
                      Delete
                    </Button>
                  </Box>
                </StyledTableCell> */}
              </StyledTableRow>
            ))
          ) : (
            <StyledTableRow>
              <StyledTableCell colSpan={5} align="center">
                no categories found!
              </StyledTableCell>
            </StyledTableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
