import React from "react";
import { Box, Typography, Button, Container, Grid, Link } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import backgroundPattern from "../../../assets/background-pattern.jpg";
import productThumb1 from "../../../assets/product-thumb-1.png";
import productThumb2 from "../../../assets/product-thumb-2.png";
import adImage1 from "../../../assets/ad-image-1.png";
import adImage2 from "../../../assets/ad-image-2.png";
const Hero = () => {
  return (
    <Box
      sx={{
        py: 5,
        backgroundImage: `url(${backgroundPattern})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      {/* <Container maxWidth="xl">
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>    
        </Box>
      </Container> */}

      <Box sx={{ p: 3 }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                backgroundColor: "#d9f0ff",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000 }}
                loop
              >
                {[
                  {
                    title: "Fresh Smoothie & Summer Juice",
                    img: `${productThumb1}`,
                  },
                  {
                    title: "Fresh Smoothie & Summer Juice",
                    img: `${productThumb1}`,
                  },
                  {
                    title: "Heinz Tomato Ketchup",
                    img: `${productThumb2}`,
                  },
                ].map((item, index) => (
                  <SwiperSlide key={index}>
                    <Grid container spacing={2} alignItems="center" p={5}>
                      <Grid size={{ xs: 12, md: 7 }}>
                        <Typography color="orange" mb={2} fontWeight={500}>
                          100% Natural
                        </Typography>
                        <Typography
                          sx={{ fontFamily: "Nunito" }}
                          variant="h3"
                          fontWeight={600}
                        >
                          {item.title}
                        </Typography>
                        <Typography my={2}>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit. Dignissim massa diam elementum.
                        </Typography>
                        <Button
                          variant="outlined"
                          size="large"
                          color="dark"
                          sx={{
                            textTransform: "uppercase",
                            borderRadius: 1,
                          }}
                        >
                          Shop Collection
                        </Button>
                      </Grid>
                      <Grid size={{ xs: 12, md: 5 }}>
                        <Box
                          component="img"
                          src={item.img}
                          alt="Product"
                          sx={{ width: "100%" }}
                        />
                      </Grid>
                    </Grid>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box>
              <Grid container spacing={11.5}>
                <Grid size={{ xs: 12, sm: 12 }}>
                  {/* Ad 1 */}
                  <Box
                    sx={{
                      flex: "1 1 35%",
                      backgroundColor: "#ecf9ee",
                      backgroundImage: `url(${adImage1})`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right bottom",
                      borderRadius: 2,
                      p: 4,
                      height: { xs: "", sm: "120%", md: "110%" },
                    }}
                  >
                    <Typography color="success.main" fontWeight={600}>
                      20% Off
                    </Typography>
                    <Typography variant="h5" fontWeight={700} my={1}>
                      Fruits & Vegetables
                    </Typography>
                    <Link href="#" underline="hover">
                      Shop Collection →
                    </Link>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 12 }}>
                  {/* Ad 2 */}
                  <Box
                    sx={{
                      backgroundColor: "#ffedea",
                      backgroundImage: `url(${adImage2})`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right bottom",
                      borderRadius: 2,
                      p: 4,
                      height: { xs: "", sm: "120%", md: "110%" },
                    }}
                  >
                    <Typography color="error.main" fontWeight={600}>
                      15% Off
                    </Typography>
                    <Typography variant="h5" fontWeight={700} my={1}>
                      Baked Products
                    </Typography>
                    <Link href="#" underline="hover">
                      Shop Collection →
                    </Link>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Hero;
