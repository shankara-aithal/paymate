import { Box, Container } from "@mui/material";
import React from "react";
import PageBanner from "../Components/PageBanner";
import InsertCategory from "../Components/InsertCategory";
import CategoryTable from "../Components/CategoryTable";
import { useContext } from "react";
import { Admin } from "../Context/AdminContext";
import { useEffect } from "react";

export default function Categories() {
  const { categories, ViewCategories } = useContext(Admin);
  useEffect(() => {
    ViewCategories();
  }, []);
  console.log(categories);
  return (
    <div>
      <Box sx={{ minHeight: "91vh" }}>
        <Box sx={{ backgroundColor: "white", py: 3 }}>
          <Container maxWidth="xl">
            <PageBanner
              firstTitle={"Home"}
              secondTitle={"Categories"}
              secondTitleLink={"/admin/categories"}
            />
          </Container>
        </Box>
        <Box sx={{ py: 3 }}>
          <Container maxWidth="xl">
            <CategoryTable categories={categories} />
            <InsertCategory />
          </Container>
        </Box>
      </Box>
    </div>
  );
}
