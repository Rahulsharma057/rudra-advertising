import {
  Box,
  Container,
  Typography,
  Grid,
  Stack,
} from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "#111",
        color: "#fff",
        mt: 10,
        py: 8,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h4">
              RUDRA
            </Typography>

            <Typography mt={2}>
              Premium Advertising &
              Content Production Agency.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6">
              Quick Links
            </Typography>

            <Stack mt={2} spacing={1}>
              <Typography>Home</Typography>
              <Typography>About</Typography>
              <Typography>Services</Typography>
              <Typography>Portfolio</Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6">
              Contact
            </Typography>

            <Typography mt={2}>
              info@rudraadvertising.com
            </Typography>

            <Typography>
              +91 9876543210
            </Typography>
          </Grid>
        </Grid>

        <Typography
        
     sx={{textAlign:"center"}}
          mt={6}
          color="grey.500"
        >
          © 2026 Rudra Advertising
        </Typography>
      </Container>
    </Box>
  );
}