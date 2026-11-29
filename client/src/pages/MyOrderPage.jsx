import { Box, Container, Typography, Divider } from "@mui/material";
import { useEffect, useState } from "react";
import { getMyOrders } from "../api/orderApi.js";

const formatPrice = (amount) =>
  `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const STATUS_STYLES = {
    Pending: {
      dot: "#FBBF24",
      color: "#FBBF24",
      bg: "rgba(251, 191, 36, 0.1)",
      border: "rgba(251, 191, 36, 0.25)",
    },
    Shipped: {
      dot: "#60A5FA",
      color: "#60A5FA",
      bg: "rgba(96, 165, 250, 0.1)",
      border: "rgba(96, 165, 250, 0.25)",
    },
    Delivered: {
      dot: "#4ADE80",
      color: "#4ADE80",
      bg: "rgba(74, 222, 128, 0.1)",
      border: "rgba(74, 222, 128, 0.25)",
    },
    Cancelled: {
      dot: "#F87171",
      color: "#F87171",
      bg: "rgba(248, 113, 113, 0.1)",
      border: "rgba(248, 113, 113, 0.25)",
    },
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getMyOrders();

        console.log("My Orders API Response:", response);

        setOrders(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load your orders.",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        py: { xs: 5, md: 7 },
      }}
    >
      <Container maxWidth="md">
        {/* Page Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            fontWeight={600}
            sx={{ letterSpacing: "-0.02em" }}
          >
            My Orders
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            Track and manage your recent purchases.
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 0.5 }}
          >
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </Typography>
        </Box>

        {/* Orders List */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {orders.map((order) => {
            const badge = STATUS_STYLES[order.status] || STATUS_STYLES.Pending;

            return (
              <Box
                key={order._id}
                sx={{
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: "10px",
                  overflow: "hidden",
                }}
              >
                {/* Card Header: Order #, Date, Status Pill */}
                <Box
                  sx={{
                    px: 3,
                    py: 2.25,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600}>
                      Order #{order._id.slice(-8).toUpperCase()}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      px: 1.25,
                      py: 0.4,
                      borderRadius: "999px",
                      bgcolor: badge.bg,
                      border: `1px solid ${badge.border}`,
                    }}
                  >
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: badge.dot,
                      }}
                    />
                    <Typography
                      variant="caption"
                      fontWeight={600}
                      sx={{ color: badge.color, lineHeight: 1.2 }}
                    >
                      {order.status}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ borderColor: "divider" }} />

                {/* Ordered Items */}
                <Box sx={{ px: 3, py: 2 }}>
                  {order.items.map((item, idx) => (
                    <Box
                      key={item._id}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        py: 1,
                        mt: idx > 0 ? 0.5 : 0,
                      }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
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
                          }}
                        />
                      </Box>

                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          {item.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Qty {item.quantity}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>

                <Divider sx={{ borderColor: "divider" }} />

                {/* Card Footer: Total */}
                <Box
                  sx={{
                    px: 3,
                    py: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Total
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {formatPrice(order.totalAmount / 100)}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
