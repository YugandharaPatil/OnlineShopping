import { createBrowserRouter } from "react-router";
import App from "../App";
import Navbar from "../components/navbar";
import Home from "../pages/Home/Home";
import CategoryPage from "../pages/Category/CategoryPage";
import Search from "../pages/Search/search";
import ShopPage from "../pages/Shops/shopPage";
import SingleProduct from "../pages/Shops/ProductDetails/SingleProduct"
import Register from "../components/Register";
import Login from "../components/Login";
import PaymentSuccess from "../components/PaymentSuccess";
const router = createBrowserRouter([
  {
    path: "/",
    element:  <App />,
    children: [{
      path: "/",
      element: <Home />
    },
    {
      path: "/search",
      element: <Search />
    },
    {
      path: "/categories/:categoryName",
      element: <CategoryPage />
    },
    {
      path: "/shop",
      element: <ShopPage />
    },
    {
      path: "/shop/:id",
      element: <SingleProduct />
    },
    {
    path: "/success",
    element: <PaymentSuccess />
  }
  ]
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  },
   
]);

export default router