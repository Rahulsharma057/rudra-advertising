import Grid from "@mui/material/Grid";

import SectionContainer from "@/components/common/SectionContainer";
import SectionHeading from "@/components/common/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import { services } from "@/constants/services";

export default function ServicesSection() {
  return (
    <SectionContainer   id="services">
      <SectionHeading
        subtitle="Our Services"
        title="Everything Your Brand Needs"
      />

      <Grid container spacing={3}>
        {services.map((service) => (
          <Grid
            size={{
              xs: 12,
              md: 4,
            }}
            key={service.title}
          >
            <ServiceCard {...service} />
          </Grid>
        ))}
      </Grid>
    </SectionContainer>
  );
}
