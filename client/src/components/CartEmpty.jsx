import { Box, Typography, Link } from "@mui/material";
import { ShoppingCartOutlined } from "@mui/icons-material";
import { Link as RouterLink } from "react-router";

export default function EmptyCart() {
  return (
    <Box
      sx={{
        minHeight: "65vh",
        bgcolor: "background.default",
        color: "text.primary",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: 3,
      }}
    >
      {/* Circular Cart Icon Badge */}
      <Box
        sx={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 3,
        }}
      >
        <ShoppingCartOutlined sx={{ fontSize: 28, color: "text.secondary" }} />
      </Box>

      {/* Heading */}
      <Typography
        variant="h5"
        fontWeight={600}
        sx={{ letterSpacing: "-0.02em" }}
      >
        Your cart is empty
      </Typography>

      {/* Subtitle */}
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          maxWidth: 380,
          mt: 1.25,
          lineHeight: 1.6,
        }}
      >
        Looks like you haven&apos;t added anything yet. Browse our Apple
        products and find something you love.
      </Typography>

      {/* CTA Button */}
      <Link
        component={RouterLink}
        to={"/"}
        variant="contained"
        sx={{
          mt: 3.5,
          px: 3,
          py: 1.35,
          textTransform: "none",
          fontWeight: 600,
          fontSize: "0.875rem",
          borderRadius: "10px",
          bgcolor: "primary.main",
          color: "primary.contrastText",
          "&:hover": { bgcolor: "#60A5FA" },
        }}
      >
        Continue Shopping
      </Link>
    </Box>
  );
}
