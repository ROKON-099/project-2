import React from "react";
import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";

// Pages
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Forget from "../Pages/Forget";
import Error from "../Pages/NotFound";
import AllVehicles from "../Pages/AllVehicles";
import VehicleDetails from "../Pages/VehicleDetails";
import AddVehicle from "../Pages/AddVehicle";
import MyProfile from "../Pages/Myprofile";
import MyBookings from "../Pages/MyBookings";

// Routes
import PrivateRoute from "./PrivateRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
        handle: { title: "Home | VehicleHub" },
      },

      {
        path: "/vehicles",
        element: <AllVehicles />,
        handle: { title: "All Vehicles | VehicleHub" },
      },

      {
        path: "/vehicle/:id",
        element: (
          <PrivateRoute>
            <VehicleDetails />
          </PrivateRoute>
        ),
        handle: { title: "Vehicle Details | VehicleHub" },
      },

      {
        path: "/add-vehicle",
        element: (
          <PrivateRoute>
            <AddVehicle />
          </PrivateRoute>
        ),
        handle: { title: "Add Vehicle | VehicleHub" },
      },

      {
        path: "/my-bookings",
        element: (
          <PrivateRoute>
            <MyBookings />
          </PrivateRoute>
        ),
        handle: { title: "My Bookings | VehicleHub" },
      },

      {
        path: "/myprofile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
        handle: { title: "My Profile | VehicleHub" },
      },

      {
        path: "/login",
        element: <Login />,
        handle: { title: "Login | VehicleHub" },
      },

      {
        path: "/register",
        element: <Register />,
        handle: { title: "Register | VehicleHub" },
      },

      {
        path: "/forget-password",
        element: <Forget />,
        handle: { title: "Forgot Password | VehicleHub" },
      },

      {
        path: "*",
        element: <Error />,
        handle: { title: "Page Not Found | VehicleHub" },
      },
    ],
  },
]);

export default router;
