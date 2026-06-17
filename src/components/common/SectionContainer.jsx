import { Container } from "@mui/material";

export default function SectionContainer({
  children,
  id,
}) {
  return (
    <Container
      id={id}
      maxWidth="xl"
      sx={{
        py: { xs: 8, md: 12 },
        scrollMarginTop: "100px",
      }}
    >
      {children}
    </Container>
  );
}