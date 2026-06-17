"use client";

import { Box, Grid } from "@mui/material";

import SectionContainer from "@/components/common/SectionContainer";
import SectionHeading from "@/components/common/SectionHeading";

const items = [
  "/videos/portfolio/p1.mp4",
  "/videos/portfolio/p2.mp4",
  "/videos/portfolio/p3.mp4",
];

export default function PortfolioSection() {
  return (
    <SectionContainer id="portfolio">
      <SectionHeading subtitle="Portfolio" title="Featured Projects" />

      <Grid container spacing={3} sx={{ mt: 4 ,justifyContent:"center"}} >
        {items.map((video, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                maxWidth: 340,
                mx: "auto",
                aspectRatio: "9 / 16",
                borderRadius: 4,
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 14px 32px rgba(0,0,0,0.18)",
                },
              }}
            >
              <Box
                component="video"
                src={video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </Box>
          </Grid>
        ))}
      </Grid>
    </SectionContainer>
  );
}