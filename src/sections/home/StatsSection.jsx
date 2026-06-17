import { Box, Grid, Typography } from "@mui/material";

import SectionContainer from "@/components/common/SectionContainer";

const stats = [
  {
    number: "500+",
    label: "Projects",
  },
  {
    number: "100+",
    label: "Brands",
  },
  {
    number: "5+",
    label: "Years",
  },
  {
    number: "20+",
    label: "Team Members",
  },
];

export default function StatsSection() {
  return (
    <SectionContainer>
      <Grid container spacing={4}>
        {stats.map((item) => (
          <Grid
            size={{
              xs: 6,
              md: 3,
            }}
            key={item.label}
          >
            <Box
              sx={{
                textAlign: "center",
              }}
            >
              <Typography variant="h2" color="primary">
                {item.number}
              </Typography>

              <Typography>{item.label}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </SectionContainer>
  );
}
