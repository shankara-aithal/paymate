import React from "react";
import { Grid, Box, Typography, Button, Container } from "@mui/material";
import adImage3 from "../../../assets/ad-image-3.png";
import adImage4 from "../../../assets/ad-image-4.png";

const Banner = () => {
  return (
    <Box py={5} sx={{ p: 0 }}>
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {/* Luxa Dark Chocolate */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: "#fbe9e7",
                backgroundImage: `url(${adImage3})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right bottom",
                borderRadius: 2,
                p: 5,
                minHeight: 280,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h5"
                fontFamily={"Garamond"}
                sx={{ color: "#ffc43f" }}
                fontWeight="bold"
                mb={1}
              >
                Upto 25% Off
              </Typography>
              <Typography
                variant="h4"
                fontFamily={"Nunito, sans-serif"}
                fontWeight="bold"
                gutterBottom
              >
                Luxa Dark Chocolate
              </Typography>
              <Typography variant="body1" mb={3}>
                Very tasty & creamy vanilla flavour creamy muffins.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                sx={{ backgroundColor: "black", width: "25%" }}
              >
                Show Now
              </Button>
            </Box>
          </Grid>

          {/* Creamy Muffins */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                backgroundColor: "#e1f5fe",
                backgroundImage: `url(${adImage4})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right bottom",
                borderRadius: 2,
                p: 5,
                minHeight: 280,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h5"
                fontFamily={"Garamond"}
                sx={{ color: "#ffc43f" }}
                fontWeight="bold"
                mb={1}
              >
                Upto 25% Off
              </Typography>
              <Typography
                variant="h4"
                fontFamily={"Nunito, sans-serif"}
                fontWeight="bold"
                gutterBottom
              >
                Creamy Muffins
              </Typography>
              <Typography variant="body1" mb={3}>
                Very tasty & creamy vanilla flavour creamy muffins.
              </Typography>
              <Button
                sx={{ backgroundColor: "black", width: "25%" }}
                variant="contained"
                color="primary"
              >
                Show Now
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Banner;
