"use client";

import { Box, Container, Typography } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";

const ACCENT = "#FF3B30";
const INK = "#14171A";

const reviews = [
  {
    name: "Meesho Seller",
    role: "E-commerce",
    text: "Amazing content quality and product shoots.",
  },
  {
    name: "Fashion Brand",
    role: "D2C Apparel",
    text: "Professional team and fast delivery.",
  },
  {
    name: "Amazon Brand",
    role: "Marketplace Seller",
    text: "Our sales improved after the campaign.",
  },
];

export default function TestimonialsSection() {
  return (
    <Box sx={{ py: { xs: 2, md: 3 } }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1.2, mb: 2 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: ACCENT,
                animation: "recPulse 1.6s ease-in-out infinite",
                "@keyframes recPulse": { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.25 } },
              }}
            />
            <Typography
              color="primary"
              fontWeight={700}
              sx={{ textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.85rem" }}
            >
              Testimonials
            </Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              letterSpacing: "-0.01em",
              fontSize: { xs: "1.9rem", sm: "2.3rem", md: "2.6rem" },
            }}
          >
            What Brands{" "}
            <Box component="span" sx={{ color: ACCENT }}>
              Say
            </Box>
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" },
            gap: { xs: 3, md: 4 },
          }}
        >
          {reviews.map((review) => (
            <Box
              key={review.name}
              sx={{
                position: "relative",
                p: 4,
                pt: 5,
                borderRadius: "20px",
                bgcolor: "#fff",
                border: "1px solid #ECECEC",
                transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 20px 40px rgba(20,23,26,0.12)",
                  borderColor: INK,
                },
              }}
            >
              <FormatQuoteIcon
                sx={{
                  position: "absolute",
                  top: 18,
                  right: 20,
                  fontSize: 38,
                  color: "#F0F0F0",
                }}
              />

              <Box sx={{ display: "flex", gap: 0.3, mb: 2 }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} sx={{ fontSize: 18, color: ACCENT }} />
                ))}
              </Box>

              <Typography sx={{ color: "text.secondary", lineHeight: 1.7, minHeight: 56 }}>
                {review.text}
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 3 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: INK,
                    color: ACCENT,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    flexShrink: 0,
                  }}
                >
                  {review.name.charAt(0)}
                </Box>
                <Box>
                  <Typography fontWeight={700} sx={{ fontSize:"0.95rem" ,lineHeight:1.3}}>
                    {review.name}
                  </Typography>
                  <Typography fontSize="0.8rem" color="text.secondary">
                    {review.role}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}