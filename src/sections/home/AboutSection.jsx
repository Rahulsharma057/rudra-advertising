"use client";

import { Grid, Typography, Box, Button, Stack } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Image from "next/image";
import SectionContainer from "@/components/common/SectionContainer";

export default function AboutSection() {
  return (
    <SectionContainer id="about">
      <Grid container sx={{ spacing: { xs: 5, md: 10 }, alignItems: "center" }}>
        {/* Left Side Visual */}
      
<Grid size={{ xs: 12, md: 6 }}>
  <Box
    sx={{
      position: "relative",
      height: { xs: 380, md: 550 },
    }}
  >
    {/* Back Image */}
    <Box
      component="img"
      src="/images/s4.jpg"
      alt="Studio Shoot"
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        width: { xs: "75%", md: "70%" },
        height: { xs: 250, md: 380 },
        objectFit: "cover",
        borderRadius: 6,
        boxShadow: "0 20px 50px rgba(0,0,0,.12)",
      }}
    />

    {/* Front Image */}
    <Box
      component="img"
      src="/images/s3.jpg"
      alt="Product Shoot"
      sx={{
        position: "absolute",
        right: 0,
        bottom: 0,
        width: { xs: "75%", md: "70%" },
        height: { xs: 250, md: 380 },
        objectFit: "cover",
        borderRadius: 6,
        border: "8px solid #fff",
        boxShadow: "0 25px 60px rgba(0,0,0,.18)",
      }}
    />

    {/* Projects Card */}
    <Box
      sx={{
        position: "absolute",
        left: { xs: 10, md: 25 },
        bottom: { xs: 80, md: 120 },
        bgcolor: "#fff",
        borderRadius: 3,
        px: 2.5,
        py: 1.5,
        boxShadow: "0 10px 25px rgba(0,0,0,.12)",
      }}
    >
      <Typography
        variant="h5"
        fontWeight={800}
        color="primary"
      >
        500+
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
      >
        Projects
      </Typography>
    </Box>

    {/* Experience Card */}
    <Box
      sx={{
        position: "absolute",
        top: 20,
        right: 20,
        bgcolor: "primary.main",
        color: "#fff",
        borderRadius: 3,
        px: 2.5,
        py: 1.5,
        textAlign: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,.15)",
      }}
    >
      <Typography fontWeight={800} variant="h5">
        5+
      </Typography>

      <Typography variant="body2">
        Years
      </Typography>
    </Box>
  </Box>
</Grid>
        {/* Right Side Content */}
        <Grid size={{ xs: 12, md: 5 }} sx={{mx:{xs:2,md:4},mt:{xs:2,md:-2},}}>
          <Typography
            sx={{
              color: "primary.main",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              mt: 1,
            }}
          >
            About Us
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontWeight: 600,
              lineHeight: 1.15,
              mb: 1,
            }}
          >
            Creative Content
            <br />
            That Drives Results
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              lineHeight: 1.2,
              fontSize: "1rem",
              mb: 2,
            }}
          >
            We help brands grow through premium content production, product
            photography, reels creation, advertising campaigns and creative
            digital marketing solutions that increase engagement and sales.
          </Typography>

          {/* Features */}
          <Stack spacing={1} sx={{ mb: 2 }}>
            <Typography>✓ Product Photography & Shoots</Typography>
            <Typography>✓ Social Media Content Creation</Typography>
            <Typography>✓ Reels & Video Production</Typography>
            <Typography>✓ Advertising & Brand Campaigns</Typography>
          </Stack>

          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            sx={{
              px: 2,
              py: 1,
              borderRadius: 1,
              fontWeight: 700,
              textTransform: "none",
            }}
          >
            Learn More
          </Button>
        </Grid>
      </Grid>
    </SectionContainer>
  );
}
