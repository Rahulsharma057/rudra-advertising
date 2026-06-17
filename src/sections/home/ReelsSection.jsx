import {
  Box,
  Grid,
  Typography,
} from "@mui/material";

import SectionContainer from "@/components/common/SectionContainer";

export default function ReelsSection() {
  return (
    <SectionContainer>
      <Typography
        variant="h2"
        mb={6}
      >
        Reels Production
      </Typography>

      <Grid
        container
        spacing={3}
      >
        {[1, 2, 3].map((item) => (
          <Grid
            key={item}
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <Box
              sx={{
                height: 500,
                borderRadius: 6,
                background:
                  "linear-gradient(135deg,#222,#555)",
              }}
            />
          </Grid>
        ))}
      </Grid>
    </SectionContainer>
  );
}