import { createBrowserRouter } from "react-router-dom";

import LoginPage from "../pages/login.page";

import RegisterPage from "../pages/register.page";

import DashboardPage from "../pages/dashboard.page";

import ProfilePage from "../pages/profile.page";

import { ProtectedRoute } from "./protected.route";

import { DashboardLayout } from "../layouts/dashboard.layout";
import DocumentsPage from "../pages/documents.page";
import ChatPage from "../pages/chat.page";
import DocumentDetailsPage from "../pages/document-details.page";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "chat",
    element: <ChatPage />,
  },

  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "documents",
    element: <DocumentsPage />,
  },

  {
    path: "documents/:id",
    element: <DocumentDetailsPage />,
  },

  {
    path: "/",

    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),

    children: [
      {
        path: "dashboard",

        element: <DashboardPage />,
      },

      {
        path: "profile",

        element: <ProfilePage />,
      },
    ],
  },
]);
