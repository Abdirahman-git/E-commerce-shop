import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Home from "./pages/Home.jsx"
import Cart from "./pages/Cart.jsx"
import Products from "./pages/Products.jsx"
import Contact from "./pages/Contact.jsx"
import Singleproduct from "./pages/Singleproduct.jsx"
import store from "./redux/store/store.js";
import { Provider } from "react-redux";
import {PersistGate}from 'redux-persist/integration/react';
import { persistStore } from "redux-persist";
import { createBrowserRouter, RouterProvider, Link, Navigate } from "react-router-dom";


import Dashboard from "./admin/components/Dashboard.jsx";
import Add from "./admin/pages/Add.jsx";
import List from "./admin/pages/List.jsx";
import Update from "./admin/pages/Update.jsx";
import AdminLogin from "./admin/pages/Adminlogin.jsx";
import Orderlist from "./admin/pages/Orderlist.jsx";
import UserLogin from "./pages/Userlogin.jsx";
import UserReg from "./pages/UserReg.jsx";
import Checkout from "./pages/Checkout.jsx";
import MyOrders from "./pages/Myorders.jsx";
import About from "./pages/About.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/product/:id",
        element: <Singleproduct />,
      },
      {
        path: "/login",
        element: <UserLogin />,
      },
      {
        path: "/register",
        element: <UserReg />,
      },
      {
        path: "/checkout",
        element: <Checkout />,
      },
      {
        path: "/orders",
        element: <MyOrders />,
      },
      {
        path: "/admin-login",
        element: <AdminLogin />,
      },
      {
        path: "/admin",
        element: <Dashboard />,
        children: [
          {
            index: true,
            element: <Navigate to="add" replace />,
          },
          {
            path: "add",
            element: <Add />,
          },
          {
            path: "list",
            element: <List />,
          },
          {
            path: "update/:id",
            element: <Update />,
          },
          {
            path: "orders",
            element: <Orderlist />,
          },
        ],
      },
    ],
  },
]);
const persist = persistStore(store)

createRoot(document.getElementById("root")).render(
  <StrictMode>
  <PersistGate persistor={persist}>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </PersistGate>
  </StrictMode>
);
