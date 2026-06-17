"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

export default function ServiceCard({
  title,
  description,
  icon: Icon,
  media,
}) {
  const isVideo = media?.type === "video";

  return (
    <Box
      sx={{
        height: "100%",
        bgcolor: "#fff",
        border: "1px solid #eee",
        borderRadius: 4,
        overflow: "hidden",
        position: "relative",
        transition: "all 0.3s ease",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 14px 32px rgba(0,0,0,0.12)",
          borderColor: "primary.main",
        },

        "&:hover .arrow-icon": {
          opacity: 1,
          transform: "translate(0,0)",
        },

        "&:hover .media-scale": {
          transform: "scale(1.06)",
        },
      }}
    >
      {/* Media */}
      {media && (
        <Box
          className="media-box"
          sx={{
            position: "relative",
            width: "100%",
            height: 220,
            overflow: "hidden",
            bgcolor: "#f3f3f3",
          }}
        >
          {isVideo ? (
            <Box
              component="video"
              className="media-scale"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.5s ease",
              }}
            >
              <source src={media.src} type="video/mp4" />
              Your browser does not support the video tag.
            </Box>
          ) : (
            <Box
              className="media-scale"
              sx={{
                position: "absolute",
                inset: 0,
                transition: "transform 0.5s ease",
              }}
            >
              <Image
                src={media.src}
                alt={title}
                fill
                sizes="(max-width:768px) 100vw, 33vw"
                style={{
                  objectFit: "cover",
                }}
              />
            </Box>
          )}

          {/* Dark Overlay */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,.25), transparent 60%)",
              pointerEvents: "none",
            }}
          />
        </Box>
      )}

      {/* Icon */}
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "primary.main",
          color: "#fff",
          ml: 4,
          mt: media ? "-28px" : 4,
          position: "relative",
          zIndex: 2,
          boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
        }}
      >
        {Icon && <Icon fontSize="medium" />}
      </Box>

      {/* Content */}
      <Box sx={{ p: 4, pt: 2 }}>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: "1.15rem",
            mb: 1,
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            lineHeight: 1.7,
          }}
        >
          {description}
        </Typography>
      </Box>

      {/* Hover Arrow */}
      <ArrowOutwardIcon
        className="arrow-icon"
        sx={{
          position: "absolute",
          top: media ? 16 : 20,
          right: 16,
          color: "#fff",
          opacity: 0,
          transform: "translate(-4px, 4px)",
          transition: "all 0.3s ease",
          filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.4))",
        }}
      />
    </Box>
  );
}