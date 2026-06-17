import { Box, Typography, Button } from "@mui/material";

export default function CTASection() {
  return (
    <Box
      sx={{
        position: "relative",
        py: 12,
        textAlign: "center",
        color: "#fff",
        borderRadius: 6,
        overflow: "hidden",

        backgroundImage: "url('/images/service-1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",

        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.65)",
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <Typography variant="h2" mb={3}>
          Ready To Grow Your Brand?
        </Typography>

        <Typography mb={4}>
          Book your next shoot with Rudra Advertising.
        </Typography>

        <Button variant="contained" color="success" sx={{mt:2,py:1,px:4}} >
          Book Now
        </Button>
      </Box>
    </Box>
  );
}
