"use client";

import { Fab } from "@mui/material";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsappButton() {
  return (
    <Fab
      color="success"
      href="https://wa.me/919999999999"
      target="_blank"
      sx={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 9999,
      }}
    >
      <FaWhatsapp />
    </Fab>
  );
}