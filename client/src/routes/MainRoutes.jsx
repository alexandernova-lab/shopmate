import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from "../layouts/MainLayout.jsx";
import HomePage from "../pages/HomePage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import ProductsDetailPage from "../pages/ProductsDetailPage.jsx";
import ShoppingCartPage from "../pages/ShoppingCartPage.jsx";
import OrderSuccessPage from "../pages/OrderSuccessPage.jsx";
import MyOrderPage from "../pages/MyOrderPage.jsx";

const MainRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "/products/:id",
          element: <ProductsDetailPage />,
        },
        {
          path: "/cart",
          element: <ShoppingCartPage />,
        },
        {
          path: "/order-success",
          element: <OrderSuccessPage />,
        },
        {
          path: "/my-order",
          element: <MyOrderPage />,
        },
      ],
    },
    {
      path: "/register",
      element: <RegisterPage />,
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
  ]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default MainRoutes;
