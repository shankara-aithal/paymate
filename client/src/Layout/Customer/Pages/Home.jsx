import { Box } from "@mui/material";
import React from "react";
import Hero from "../Components/Hero";
import ProductList from "../Components/ProductList";
import Banner from "../Components/Banner";
import AboutContent from "../Components/AboutContent";
import LatestProducts from "../Components/LatestProducts";
import { useEffect } from "react";
import { useContext } from "react";
import { Customer } from "../Context/CustomerContext";

export default function Home() {
  const { ViewProducts, allProducts, allCategories, host, navigate } =
    useContext(Customer);
  useEffect(() => {
    ViewProducts();
  }, []);
  // console.log(allProducts, allCategories);
  return (
    <Box>
      <Box>
        <Hero />
      </Box>
      <Box>
        <ProductList
          allProducts={allProducts}
          host={host}
          allCategories={allCategories}
          navigate={navigate}
        />
      </Box>
      <Box>
        <Banner />
      </Box>
      <Box>
        <AboutContent />
      </Box>
      {/* <Box>
        <LatestProducts allProducts={allProducts} host={host} />
      </Box> */}
    </Box>
  );
}
