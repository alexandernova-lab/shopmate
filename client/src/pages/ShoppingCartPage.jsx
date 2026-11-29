import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  Link,
  Typography,
} from "@mui/material";
import { Add, Remove } from "@mui/icons-material";
import { getCart, removeCartItem } from "../api/cartApi.js";
import CartEmpty from "../components/CartEmpty.jsx";
import { Link as RouterLink, useNavigate } from "react-router";
import { createOrder } from "../api/orderApi.js";

const formatPrice = (amount) =>
  `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function CartPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await getCart();

        const cartItems = response.data.items.map((item) => ({
          id: item.product._id,
          name: item.product.name,
          unitPrice: item.product.price / 100,
          quantity: item.quantity,
          imageUrl: item.product.images?.[0]?.image_url,
        }));
        setItems(cartItems);
      } catch (error) {
        console.error("Failed to fetch cart:", error);
        setError(error.response?.data?.message || "Failed to load cart.");
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, []);

  const handleUpdateQty = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);

      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Failed to remove cart item:", error);
    }
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  const handleCheckout = async () => {
    try {
      const response = await createOrder();

      navigate("/order-success", {
        state: { order: response.data },
      });

      console.log("Order created:", response.data);
    } catch (error) {
      console.error("Checkout failed:", error);
    }
  };

  if (loading) return <p>Loading cart...</p>;

  if (error) return <p>{error}</p>;

  return (
    <>
      {items.length === 0 && <CartEmpty />}
      {items.length > 0 && (
        <Box
          sx={{
            minHeight: "100vh",
            bgcolor: "background.default",
            color: "text.primary",
            py: { xs: 5, md: 7 },
          }}
        >
          <Container maxWidth="lg">
            {/* Top Header Row */}
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 2,
                mb: 5,
              }}
            >
              <Box>
                <Typography
                  variant="h4"
                  fontWeight={600}
                  sx={{ letterSpacing: "-0.02em" }}
                >
                  Shopping Cart
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.75 }}
                >
                  {totalCount} {totalCount === 1 ? "item" : "items"}
                </Typography>
              </Box>

              <Link
                component={RouterLink}
                to={"/"}
                underline="none"
                sx={{
                  color: "#60A5FA", // --color-link
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  mt: 0.5,
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Continue Shopping
              </Link>
            </Box>

            {/* Main 2-Column Layout */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", lg: "1fr 340px" },
                gap: { xs: 5, lg: 6 },
                alignItems: "start",
              }}
            >
              {/* Left Column: Cart Items List */}
              <Box>
                {items.map((item, index) => {
                  const lineTotal = item.unitPrice * item.quantity;

                  return (
                    <Box key={item.id}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          gap: { xs: 2, sm: 3 },
                          py: 3,
                          pt: index === 0 ? 1 : 3,
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            gap: 2.5,
                            alignItems: "flex-start",
                          }}
                        >
                          {/* Thumbnail Box */}
                          <Box
                            sx={{
                              width: { xs: 84, sm: 104 },
                              height: { xs: 84, sm: 104 },
                              flexShrink: 0,
                              bgcolor: "background.paper",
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
                                width: 100,
                                height: 100,
                                objectFit: "contain",
                                borderRadius: 2,
                                backgroundColor: "#1C1D22",
                              }}
                            />
                          </Box>

                          {/* Item Info + Quantity Stepper + Remove */}
                          <Box>
                            <Typography variant="subtitle1" fontWeight={600}>
                              {item.name}
                            </Typography>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ mt: 0.25 }}
                            >
                              {formatPrice(item.unitPrice)} each
                            </Typography>

                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                                mt: 2,
                              }}
                            >
                              {/* Stepper */}
                              <Box
                                sx={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                  bgcolor: "background.paper",
                                  border: "1px solid",
                                  borderColor: "divider",
                                  borderRadius: "10px",
                                  overflow: "hidden",
                                }}
                              >
                                <IconButton
                                  size="small"
                                  onClick={() => handleUpdateQty(item.id, -1)}
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  sx={{
                                    borderRadius: 0,
                                    px: 1.5,
                                    py: 0.75,
                                    color: "text.secondary",
                                    "&:hover": {
                                      color: "text.primary",
                                      bgcolor: "transparent",
                                    },
                                  }}
                                >
                                  <Remove sx={{ fontSize: 16 }} />
                                </IconButton>

                                <Typography
                                  variant="body2"
                                  fontWeight={600}
                                  sx={{
                                    minWidth: 28,
                                    textAlign: "center",
                                    userSelect: "none",
                                  }}
                                >
                                  {item.quantity}
                                </Typography>

                                <IconButton
                                  size="small"
                                  onClick={() => handleUpdateQty(item.id, 1)}
                                  aria-label={`Increase quantity of ${item.name}`}
                                  sx={{
                                    borderRadius: 0,
                                    px: 1.5,
                                    py: 0.75,
                                    color: "text.primary",
                                    "&:hover": { bgcolor: "transparent" },
                                  }}
                                >
                                  <Add sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Box>

                              {/* Remove Action */}
                              <Button
                                type="button"
                                variant="text"
                                disableRipple
                                onClick={() => handleRemove(item.id)}
                                sx={{
                                  minWidth: "auto",
                                  p: 0,
                                  textTransform: "none",
                                  fontSize: "0.875rem",
                                  fontWeight: 400,
                                  color: "text.secondary",
                                  "&:hover": {
                                    color: "text.primary",
                                    bgcolor: "transparent",
                                  },
                                }}
                              >
                                Remove
                              </Button>
                            </Box>
                          </Box>
                        </Box>

                        {/* Line Total on Right */}
                        <Typography
                          variant="subtitle1"
                          fontWeight={600}
                          sx={{ whiteSpace: "nowrap" }}
                        >
                          {formatPrice(lineTotal)}
                        </Typography>
                      </Box>

                      {index < items.length - 1 && (
                        <Divider sx={{ borderColor: "divider" }} />
                      )}
                    </Box>
                  );
                })}
              </Box>

              {/* Right Column: Order Summary Card */}
              <Box
                sx={{
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: "10px",
                  p: 3,
                }}
              >
                <Typography variant="h6" fontWeight={600} sx={{ mb: 2.5 }}>
                  Order Summary
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1.5,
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
                    mb: 2.5,
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Shipping
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    Free
                  </Typography>
                </Box>

                <Divider sx={{ borderColor: "divider", mb: 2.5 }} />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <Typography variant="subtitle1" fontWeight={600}>
                    Total
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {formatPrice(subtotal)}
                  </Typography>
                </Box>

                <Button
                  onClick={handleCheckout}
                  variant="contained"
                  fullWidth
                  disableElevation
                  sx={{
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
                  Proceed to Checkout
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>
      )}
    </>
  );
}
