import api from "./axios.js";

export const addToCart = async (productId, quantity) => {
  const response = await api.post("/cart/items", {
    productId,
    quantity,
  });
  return response.data;
};

export const getCart = async () => {
  const response = await api.get("/cart");
  return response.data;
};

export const removeCartItem = async (productId) => {
  const response = await api.delete(`/cart/items/${productId}`);
  return response.data;
};
