"use client";

import {
  Box,
  Grid,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

import SectionContainer from "@/components/common/SectionContainer";

export default function ContactSection() {
  return (
    <SectionContainer id="contact">
      <Box
        sx={{
          background: "#F8F8F8",
          borderRadius: 6,
          overflow: "hidden",
        }}
      >
        <Grid container>
          {/* Left Side */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                height: "100%",
                p: { xs: 4, md: 6 },
                bgcolor: "#111",
                color: "#fff",
              }}
            >
              <Typography
                variant="h3"
                fontWeight={800}
                mb={2}
              >
                Let's Talk
              </Typography>

              <Typography
                sx={{
                  opacity: 0.8,
                  mb: 5,
                  lineHeight: 1.8,
                }}
              >
                Ready to grow your brand? Get in touch with our team
                for professional advertising, product shoots and
                digital marketing solutions.
              </Typography>

              <Stack spacing={3}>
                <Stack direction="row" spacing={2}>
                  <PhoneOutlinedIcon />
                  <Typography>+91 98765 43210</Typography>
                </Stack>

                <Stack direction="row" spacing={2}>
                  <EmailOutlinedIcon />
                  <Typography>info@rudra.com</Typography>
                </Stack>

                <Stack direction="row" spacing={2}>
                  <LocationOnOutlinedIcon />
                  <Typography>
                    Noida, Uttar Pradesh, India
                  </Typography>
                </Stack>
              </Stack>
            </Box>
          </Grid>

          {/* Right Side Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              sx={{
                p: { xs: 3, md: 6 },
              }}
            >
              <Typography
                variant="h4"
                fontWeight={700}
                sx={{      mb:4}}
              >
                Send Us a Message
              </Typography>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Full Name"
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Email Address"
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Company Name"
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={5}
                    label="Tell us about your project"
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      px: 4,
                      py: 1,
                      borderRadius: "12px",
                      bgcolor: "#3880cd",
                      textTransform: "none",
                      fontWeight: 700,

                      "&:hover": {
                        bgcolor: "#E53026",
                      },
                    }}
                  >
                    Send Inquiry
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </SectionContainer>
  );
}