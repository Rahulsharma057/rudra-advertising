"use client";

import { useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Drawer,
  Stack,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const menuItems = [
  { label: "Home", id: "home" },
  { label: "Services", id: "services" },
  { label: "Portfolio", id: "portfolio" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleScroll = (id) => {
    const element =
      document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid #eee",
          color: "#111",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              height: 80,
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{ cursor: "pointer" }}
              onClick={() =>
                handleScroll("home")
              }
            >
              <Typography
                variant="h5"
                fontWeight={800}
              >
                RUDRA
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                Advertising Studio
              </Typography>
            </Box>

            <Box
              sx={{
                display: {
                  xs: "none",
                  md: "flex",
                },
                gap: 2,
                alignItems: "center",
              }}
            >
              {menuItems.map((item) => (
                <Button
                  key={item.id}
                  color="inherit"
                  onClick={() =>
                    handleScroll(item.id)
                  }
                >
                  {item.label}
                </Button>
              ))}

              <Button
                variant="contained"
                onClick={() =>
                  handleScroll("contact")
                }
              >
                Book Shoot
              </Button>
            </Box>

            <IconButton
              sx={{
                display: {
                  xs: "flex",
                  md: "none",
                },
              }}
              onClick={() =>
                setOpen(true)
              }
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={() =>
          setOpen(false)
        }
      >
        <Box
          sx={{
            width: 280,
            p: 3,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent:
                "space-between",
              mb: 4,
            }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
            >
              Menu
            </Typography>

            <IconButton
              onClick={() =>
                setOpen(false)
              }
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <Stack spacing={2}>
            {menuItems.map((item) => (
              <Button
                key={item.id}
                color="inherit"
                onClick={() =>
                  handleScroll(item.id)
                }
                sx={{
                  justifyContent:
                    "flex-start",
                }}
              >
                {item.label}
              </Button>
            ))}

            <Button
              variant="contained"
              onClick={() =>
                handleScroll("contact")
              }
            >
              Book Shoot
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </>
  );
}