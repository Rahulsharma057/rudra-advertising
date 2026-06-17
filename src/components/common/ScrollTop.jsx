"use client";

import { Fab } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useEffect, useState } from "react";

export default function ScrollTop() {
  const [show, setShow] =
    useState(false);

  useEffect(() => {
    const handleScroll = () =>
      setShow(window.scrollY > 300);

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  if (!show) return null;

  return (
    <Fab
      color="primary"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      sx={{
        position: "fixed",
        bottom: 90,
        right: 24,
      }}
    >
      <KeyboardArrowUpIcon />
    </Fab>
  );
}