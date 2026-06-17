"use client";

import Image from "next/image";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import Grid from "@mui/material/Grid";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

export default function HeroSection() {
  return (
    <Box
      id="home"
      sx={{
        py: { xs: 6, md: 5 },
        scrollMarginTop: "100px",
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          sx={{ alignItems: "center" }}
        >
          {/* Left Side */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              py: { xs: 6, md: 5 },
              textAlign: { xs: "center", md: "left" },
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", md: "flex-start" },
            }}
          >
            <Stack
              direction="row"
              sx={{ alignItems: "center" }}
              spacing={1.2}
              mb={2}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: "#FF3B30",
                  flexShrink: 0,
                  animation: "recPulse 1.6s ease-in-out infinite",
                  "@keyframes recPulse": {
                    "0%,100%": { opacity: 1 },
                    "50%": { opacity: 0.25 },
                  },
                }}
              />
              <Typography
                color="primary"
                fontWeight={700}
                sx={{
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  fontSize: "0.85rem",
                }}
              >
                Creative Advertising Agency
              </Typography>
            </Stack>

            <Typography
              variant="h1"
              sx={{
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                fontSize: { xs: "2.1rem", sm: "2.75rem", md: "3.4rem" },
              }}
            >
              We Create Content That{" "}
              <Box
                component="span"
                sx={{ color: "#FF3B30", whiteSpace: "nowrap" }}
              >
                Sells
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: 1,
                maxWidth: 440,
                color: "text.secondary",
                lineHeight: 1.7,
                fontSize: "1.05rem",
              }}
            >
              Professional reels, product photography, and indoor/outdoor
              campaigns built for modern brands.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              width={{ xs: "100%", sm: "auto" }}
              sx={{ mt: 2, justifyContent: { xs: "center", md: "flex-start" } }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<PlayArrowIcon />}
                sx={{
                  bgcolor: "#14171A",
                  borderRadius: "10px",
                  px: 2.5,
                  py: 1,
                  fontWeight: 700,
                  boxShadow: "none",
                  "&:hover": {
                    bgcolor: "#FF3B30",
                    boxShadow: "0 10px 24px rgba(255,59,48,0.3)",
                  },
                }}
              >
                View Portfolio
              </Button>

              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderRadius: "10px",
                  px: 2.5,
                  py: 1,
                  fontWeight: 700,
                  borderColor: "#14171A",
                  color: "#14171A",
                  "&:hover": {
                    borderColor: "#14171A",
                    bgcolor: "#14171A",
                    color: "#fff",
                  },
                }}
              >
                Contact Us
              </Button>
            </Stack>
          </Grid>

          {/* Right Side */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: { xs: 430, sm: 380, md: 560 },

                borderRadius: "24px",
                overflow: "hidden",
              }}
            >
              <Image
                src="/images/hero.jpg"
                alt="hero"
                fill
                sx={{ objectFit: {xs:"cover",md:"contain"} }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
