import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  Typography,
} from "@mui/material";
import { Add, ChevronLeft, ChevronRight, Remove } from "@mui/icons-material";
import { useParams } from "react-router";
import { getProductById } from "../api/productApi.js";
import { addToCart } from "../api/cartApi.js";

export default function ProductDetailsPage() {
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data.data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
        setError("Failed to load product. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handlePrevImage = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1,
    );
  };

  const handleNextImage = () => {
    setSelectedIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1,
    );
  };

  const handleDecreaseQty = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncreaseQty = () => {
    setQuantity((prev) => (prev < product.stock ? prev + 1 : prev));
  };

  // handle addToCart
  const handleAddToCart = async () => {
    try {
      const response = await addToCart(product._id, quantity);
      console.log(response.message);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        py: { xs: 4, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: { xs: 4, md: 6 },
            alignItems: "start",
          }}
        >
          {/* Left Column: Image Gallery */}
          <Box>
            {/* Main Image Viewer */}
            <Box
              sx={{
                position: "relative",
                aspectRatio: "1 / 1",
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Left Arrow */}
              <IconButton
                onClick={handlePrevImage}
                aria-label="Previous image"
                sx={{
                  position: "absolute",
                  left: 14,
                  width: 36,
                  height: 36,
                  bgcolor: "background.default",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: "10px",
                  color: "text.secondary",
                  "&:hover": {
                    bgcolor: "background.paper",
                    color: "text.primary",
                  },
                }}
              >
                <ChevronLeft fontSize="small" />
              </IconButton>

              <Box
                component="img"
                src={product.images[selectedIndex].image_url}
                alt={product.name}
                sx={{
                  width: "85%",
                  height: "85%",
                  objectFit: "contain",
                }}
              />

              {/* Right Arrow */}
              <IconButton
                onClick={handleNextImage}
                aria-label="Next image"
                sx={{
                  position: "absolute",
                  right: 14,
                  width: 36,
                  height: 36,
                  bgcolor: "background.default",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: "10px",
                  color: "text.secondary",
                  "&:hover": {
                    bgcolor: "background.paper",
                    color: "text.primary",
                  },
                }}
              >
                <ChevronRight fontSize="small" />
              </IconButton>
            </Box>

            {/* Thumbnail Boxes */}
            <Box sx={{ display: "flex", gap: 1.5, mt: 2 }}>
              {product.images.map((label, index) => {
                const isSelected = selectedIndex === index;
                return (
                  <Box
                    key={label._id}
                    component="button"
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    sx={{
                      width: 72,
                      height: 72,
                      bgcolor: "background.paper",
                      border: isSelected ? "1.5px solid" : "1px solid",
                      borderColor: isSelected ? "primary.main" : "divider",
                      borderRadius: "10px",
                      color: isSelected ? "text.primary" : "text.secondary",
                      fontSize: "0.75rem",
                      fontWeight: isSelected ? 600 : 400,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      transition: "border-color 0.15s ease",
                    }}
                  >
                    <Box
                      component="img"
                      src={label.image_url}
                      alt={`${product.name} ${index + 1}`}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        p: 0.5,
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          </Box>

          {/* Right Column: Product Info & Actions */}
          <Box sx={{ pt: { md: 1 } }}>
            <Typography
              variant="h4"
              fontWeight={600}
              sx={{ letterSpacing: "-0.02em" }}
            >
              {product.name}
            </Typography>

            <Typography variant="h5" fontWeight={600} sx={{ mt: 2 }}>
              {product.price}
            </Typography>

            {/* Stock Status */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 2 }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: "#4ADE80", // --color-success
                }}
              />
              <Typography
                variant="body2"
                fontWeight={500}
                sx={{ color: "#4ADE80" }}
              >
                In Stock
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {product.stock} available
              </Typography>
            </Box>

            {/* Description */}
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2.5 }}>
              {product.description}
            </Typography>

            <Divider sx={{ my: 3, borderColor: "divider" }} />

            {/* Quantity Selector */}
            <Typography variant="body2" fontWeight={600} sx={{ mb: 1.5 }}>
              Quantity
            </Typography>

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
                onClick={handleDecreaseQty}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                sx={{
                  borderRadius: 0,
                  px: 1.75,
                  py: 1.25,
                  color: "text.secondary",
                  "&:hover": { color: "text.primary", bgcolor: "transparent" },
                }}
              >
                <Remove fontSize="small" />
              </IconButton>

              <Typography
                variant="body2"
                fontWeight={600}
                sx={{ minWidth: 36, textAlign: "center", userSelect: "none" }}
              >
                {quantity}
              </Typography>

              <IconButton
                onClick={handleIncreaseQty}
                disabled={quantity >= product.stock}
                aria-label="Increase quantity"
                sx={{
                  borderRadius: 0,
                  px: 1.75,
                  py: 1.25,
                  color: "text.primary",
                  "&:hover": { bgcolor: "transparent" },
                }}
              >
                <Add fontSize="small" />
              </IconButton>
            </Box>

            {/* Add to Cart Button */}
            <Box sx={{ mt: 3 }}>
              <Button
                onClick={handleAddToCart}
                variant="contained"
                fullWidth
                disableElevation
                sx={{
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  borderRadius: "10px",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  "&:hover": { bgcolor: "#60A5FA" },
                }}
              >
                Add to Cart
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
