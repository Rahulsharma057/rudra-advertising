import {
  Box,
  Typography,
} from "@mui/material";

export default function TeamSection() {
  return (
    <Box sx={{ py: 10 }}>
      <Typography
        variant="h2"
        mb={5}
      >
        Our Team
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: 3,
        }}
      >
        {[1, 2, 3, 4].map((item) => (
          <Box
            key={item}
            sx={{
              height: 350,
              bgcolor: "#f5f5f5",
              borderRadius: 5,
            }}
          />
        ))}
      </Box>
    </Box>
  );
}