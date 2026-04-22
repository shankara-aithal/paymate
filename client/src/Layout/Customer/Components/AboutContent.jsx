import React from "react";
import { Box, Grid, Typography, Container, useTheme } from "@mui/material";
import phone from "../../../assets/phone.png";
const AboutContent = () => {
  const theme = useTheme();

  return (
    <Box py={5} my={5} sx={{ backgroundColor: "#fff" }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            bgcolor: "#fff9eb",
            borderRadius: 5,
            py: 5,
            my: 5,
            px: { xs: 2, md: 5 },
            backgroundImage: "url(/images/bg-pattern-2.png)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Grid container spacing={4} alignItems="center">
            {/* Left - Mobile Phone Image */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                component="img"
                src={phone}
                alt="App Preview"
                sx={{
                  width: "100%",
                  maxWidth: 300,
                  display: "block",
                  mx: "auto",
                  marginTop: "-140px",
                  marginBottom: "-140px",
                }}
              />
            </Grid>

            {/* Right - Text Content */}
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
                sx={{ mt: { xs: 4, md: 0 } }}
              >
                Shop faster with foodmart App
              </Typography>

              <Typography variant="body1" color="text.secondary" mb={3}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Sagittis sed ptibus liberolectus nonet psryroin. Amet sed lorem
                posuere sit iaculis amet, ac urna. Adipiscing fames semper erat
                ac in suspendisse iaculis. Amet blandit tortor praesent ante
                vitae. A, enim pretiummi senectus magna. Sagittis sed ptibus
                liberolectus non et psryroin.
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutContent;
