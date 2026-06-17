"use client";

import { Box, Container, Typography } from "@mui/material";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";
import MovieCreationOutlinedIcon from "@mui/icons-material/MovieCreationOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import Diversity3OutlinedIcon from "@mui/icons-material/Diversity3Outlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import SavingsOutlinedIcon from "@mui/icons-material/SavingsOutlined";

const points = [
  {
    title: "Professional Product Shoots",
    desc: "High-quality imagery that makes your products stand out.",
    icon: PhotoCameraOutlinedIcon,
  },
  {
    title: "Creative Reels Production",
    desc: "Engaging, trend-driven reels crafted to grab attention.",
    icon: MovieCreationOutlinedIcon,
  },
  {
    title: "Indoor & Outdoor Locations",
    desc: "Flexible setups tailored to your shoot's vision.",
    icon: LocationOnOutlinedIcon,
  },
  {
    title: "Experienced Models",
    desc: "Skilled models who bring your brand story to life.",
    icon: Diversity3OutlinedIcon,
  },
  {
    title: "Fast Delivery",
    desc: "Quick turnaround without compromising on quality.",
    icon: BoltOutlinedIcon,
  },
  {
    title: "Affordable Packages",
    desc: "Premium results that fit comfortably within your budget.",
    icon: SavingsOutlinedIcon,
  },
];

export default function WhyChooseUs() {
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: "#fafafa" }}>
      <Container maxWidth="lg">
        <Typography
          variant="overline"
          sx={{
            display: "block",
            textAlign: "center",
            color: "primary.main",
            fontWeight: 600,
            letterSpacing: 2,
          }}
        >
          Our Strengths
        </Typography>

        <Typography
          variant="h2"
          sx={{
            textAlign: "center",
            fontWeight: 700,
            mb: { xs: 5, md: 7 },
            fontSize: { xs: "2rem", md: "2.75rem" },
          }}
        >
          Why Choose Us
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          {points.map(({ title, desc, icon: Icon }) => (
            <Box
              key={title}
              sx={{
                p: 4,
                bgcolor: "#fff",
                border: "1px solid #eee",
                borderRadius: 4,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 14px 32px rgba(0,0,0,0.10)",
                  borderColor: "primary.main",
                },
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "primary.main",
                  color: "#fff",
                  mb: 2.5,
                }}
              >
                <Icon fontSize="medium" />
              </Box>

              <Typography fontWeight={700} mb={1} fontSize="1.1rem">
                {title}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}