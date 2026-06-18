import { createBrowserRouter } from "react-router-dom";

import LoginPage from "../pages/login.page";

import RegisterPage from "../pages/register.page";


import { ProtectedRoute } from "./protected.route";

import ChatPage from "../pages/chat.page";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "chat",
    element: (
      <ProtectedRoute>
        <ChatPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/register",
    element: <RegisterPage />,
  },
]);
