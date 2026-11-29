import { Box, Container, Typography, Button, Divider } from "@mui/material";
import { Check } from "@mui/icons-material";
import { useLocation } from "react-router";

const formatPrice = (amount) =>
  `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function OrderSuccessPage() {
  const location = useLocation();
  const order = location.state?.order;

  const subtotal = order
    ? order.items.reduce(
        (sum, item) => sum + (item.price / 100) * item.quantity,
        0,
      )
    : 0;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        py: { xs: 6, md: 8 },
      }}
    >
      <Container maxWidth="md">
        {/* Top Success Badge & Heading */}
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              bgcolor: "rgba(74, 222, 128, 0.08)", // subtle --color-success tint
              border: "1.5px solid #4ADE80", // --color-success
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3,
            }}
          >
            <Check sx={{ fontSize: 28, color: "#4ADE80" }} />
          </Box>

          <Typography
            variant="h4"
            fontWeight={600}
            sx={{ letterSpacing: "-0.02em" }}
          >
            Order Placed Successfully!
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ maxWidth: 440, mx: "auto", mt: 1.5, lineHeight: 1.6 }}
          >
            Thank you for shopping with ShopMate. We&apos;ve received your order
            and will start preparing it right away.
          </Typography>
        </Box>

        {/* Order Meta Summary Card */}
        <Box
          sx={{
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: "10px",
            px: 3,
            py: 2.5,
            mb: 3,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1.4fr 1fr 1fr" },
            gap: 2.5,
          }}
        >
          <Box>
            <Typography variant="caption" color="text.secondary">
              Order ID
            </Typography>
            <Typography
              variant="body2"
              fontWeight={600}
              sx={{ mt: 0.5, wordBreak: "break-all" }}
            >
              {order._id}
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary">
              Order date
            </Typography>
            <Typography variant="body2" fontWeight={600} sx={{ mt: 0.5 }}>
              {new Date(order.createdAt).toLocaleDateString()}
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary">
              Status
            </Typography>
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 0.75, mt: 0.5 }}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "#FBBF24",
                }}
              />
              <Typography
                variant="body2"
                fontWeight={600}
                sx={{ color: "#FBBF24" }}
              >
                {order.status}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Ordered Products & Totals Card */}
        <Box
          sx={{
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: "10px",
            p: 3,
          }}
        >
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
            Ordered Products
          </Typography>

          {order.items.map((item) => {
            const unitPrice = item.price / 100;
            const lineTotal = unitPrice * item.quantity;

            return (
              <Box key={item._id}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                    py: 2,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        flexShrink: 0,
                        bgcolor: "background.default",
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Box
                        component="img"
                        src={item.imageUrl}
                        alt={item.name}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          borderRadius: "10px",
                        }}
                      />
                    </Box>

                    <Box>
                      <Typography variant="body2" fontWeight={600}>
                        {item.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Qty {item.quantity} &times; {formatPrice(unitPrice)}
                      </Typography>
                    </Box>
                  </Box>

                  <Typography variant="body2" fontWeight={600}>
                    {formatPrice(lineTotal)}
                  </Typography>
                </Box>

                <Divider sx={{ borderColor: "divider" }} />
              </Box>
            );
          })}

          {/* Subtotal, Shipping & Total */}
          <Box sx={{ pt: 2.5 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 1.25,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Subtotal
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {formatPrice(subtotal)}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Shipping
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                Free
              </Typography>
            </Box>

            <Divider sx={{ borderColor: "divider", mb: 2 }} />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography variant="subtitle1" fontWeight={600}>
                Total
              </Typography>
              <Typography variant="subtitle1" fontWeight={600}>
                {formatPrice(subtotal)}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Bottom Action Buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 1.5,
            mt: 4,
          }}
        >
          <Button
            href="/orders"
            variant="contained"
            disableElevation
            sx={{
              px: 2.5,
              py: 1.15,
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.875rem",
              borderRadius: "10px",
              bgcolor: "primary.main",
              color: "primary.contrastText",
              "&:hover": { bgcolor: "#60A5FA" },
            }}
          >
            View My Orders
          </Button>

          <Button
            href="/products"
            variant="outlined"
            disableElevation
            sx={{
              px: 2.5,
              py: 1.15,
              textTransform: "none",
              fontWeight: 500,
              fontSize: "0.875rem",
              borderRadius: "10px",
              bgcolor: "background.paper",
              borderColor: "divider",
              color: "text.primary",
              "&:hover": {
                bgcolor: "rgba(255, 255, 255, 0.04)",
                borderColor: "divider",
              },
            }}
          >
            Continue Shopping
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
