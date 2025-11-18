import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AuthForm from "./Component/Signup/AuthForm.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Dashboard from "./Component/Dashboard/Dashboard.jsx";




// ROUTER SETUP
const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthForm />,
  },
  {
    path:"/dashboard",
    element:<ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }

]);



function App() {
  return <RouterProvider router={router} />;
}

export default App;
