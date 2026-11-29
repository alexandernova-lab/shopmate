import api from "./axios.js";

export const createOrder = async () => {
  const response = await api.post("/order");
  return response.data;
};

export const getMyOrders = async () => {
  const response = await api.get("/order");
  return response.data;
};
