import {
  Box,
  Typography,
} from "@mui/material";

export default function CompanyStory() {
  return (
    <Box sx={{ py: 10 }}>
      <Typography
        variant="h2"
        mb={3}
      >
        Our Story
      </Typography>

      <Typography color="text.secondary">
        Rudra Advertising helps brands
        create premium content, product
        shoots, reels, influencer videos,
        catalog shoots and advertising
        campaigns.
      </Typography>
    </Box>
  );
}