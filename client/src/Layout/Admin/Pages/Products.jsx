import {
  Box,
  Container,
  Grid,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import PageBanner from "../Components/PageBanner";
import ProductForm from "../Components/ProductForm";
import ProductTable from "../Components/ProductTable";
import { Admin } from "../Context/AdminContext";

export default function Products() {
  const { ViewProducts, allProducts, categories } = useContext(Admin);

  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    ViewProducts();
  }, []);

  useEffect(() => {
    let result = allProducts;

    if (searchText.trim()) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (selectedCategory != "All Categories") {
      result = result.filter(
        (product) => product?.category?._id == selectedCategory
      );
    }

    setFilteredProducts(result);
  }, [allProducts, searchText, selectedCategory]);

  return (
    <Box sx={{ minHeight: "91vh" }}>
      <Box sx={{ backgroundColor: "white", py: 3 }}>
        <Container maxWidth="xl">
          <PageBanner
            firstTitle={"Home"}
            secondTitle={"Products"}
            secondTitleLink={"/admin/products"}
          />
        </Container>
      </Box>

      <Box sx={{ py: 3 }}>
        <Container maxWidth="xxl">
          {/* Search & Filter Row */}
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid size={{ xs: 12, sm: 8 }}>
              <TextField
                fullWidth
                type="search"
                label="Search Product Title"
                variant="outlined"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <FormControl fullWidth>
                <InputLabel id="filter-category-label">
                  Filter by Category
                </InputLabel>
                <Select
                  fullWidth
                  labelId="filter-category-label"
                  value={selectedCategory}
                  label="Filter by Category"
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <MenuItem value="All Categories" selected>
                    All Categories
                  </MenuItem>
                  {categories?.map((cat) => (
                    <MenuItem key={cat._id} value={cat._id}>
                      {cat.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <ProductTable allProducts={filteredProducts} />
          <ProductForm />
        </Container>
      </Box>
    </Box>
  );
}
