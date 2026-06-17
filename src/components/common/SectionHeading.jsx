import { Typography, Box } from "@mui/material";

export default function SectionHeading({
  subtitle,
  title,
}) {
  return (
    <Box mb={6}>
      <Typography
        color="primary"
        fontWeight={600}
      >
        {subtitle}
      </Typography>

      <Typography
        variant="h2"
        sx={{
          mt: 1,
          maxWidth: 700,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}