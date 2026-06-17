"use client";

import { Box, Container, Typography, Stack } from "@mui/material";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";

const ACCENT = "#FF3B30";

export default function BrandsSection() {
  const brands = ["MEESHO", "AMAZON", "FLIPKART", "MYNTRA", "AJIO"];

  return (
    <Container maxWidth="xl">
      <Box
        sx={{
          py: { xs: 5, md: 7 },
           // height: { xs: 500, md: 300 },
          borderRadius: 4,
          bgcolor: "#fafafa",
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            textTransform: "uppercase",
            letterSpacing: 3,
            color: "text.secondary",
            fontWeight: 700,
            fontSize: { xs: "0.75rem", md: "0.85rem" },
            mb: 1,
          }}
        >
          Trusted By Growing Brands
        </Typography>

        <Typography
          sx={{
            fontWeight: 800,
            fontSize: { xs: "1.5rem", md: "2.2rem" },
            mb: { xs: 3, md: 5 },
            color: "#111",
          }}
        >
          Trusted Marketplace Partners
        </Typography>

        <Stack
          direction="row"
          spacing={{ xs: 2, md: 3 }}
          sx={{
            display:"flex",
  
            justifyContent: { xs: "flex-start", md: "center" },
          //  overflowX: { xs: "auto", md: "visible" },
            flexWrap: { xs: "wrap", md: "wrap" },
            px: { xs: 1, md: 0 },
            scrollbarWidth: "none",

            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          {brands.map((brand) => (
            <Box
              key={brand}
              sx={{
                minWidth: { xs: 120, md: 190 },
                flexShrink: 0,
                bgcolor: "#fff",
                border: "1px solid #ececec",
                borderRadius: "18px",
                px: { xs: 2, md: 3 },
                py: { xs: 2, md: 2.5 },
                transition: "all .35s ease",
                cursor: "pointer",
                my:1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1.2,

                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow:
                    "0 12px 30px rgba(0,0,0,0.08)",
                  borderColor: ACCENT,
                },

                "&:hover .brand-icon": {
                  color: ACCENT,
                },
              }}
            >
              <VerifiedOutlinedIcon
                className="brand-icon"
                sx={{
                  fontSize: { xs: 20, md: 24 },
                  transition: ".3s",
                  color: "#555",
                }}
              />

              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "0.95rem", md: "1.1rem" },
                  letterSpacing: ".5px",
                  color: "#222",
                  whiteSpace: "nowrap",
                }}
              >
                {brand}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Container>
  );
}