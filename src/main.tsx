import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./components/Layout";
import { ThemeProvider } from "./context/ThemeComtext";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Dish from "./pages/Dish";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ErrorPage from "./pages/Error";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "matsedill", element: <Menu /> },
      { path: "matsedill/:id", element: <Dish /> },
      { path: "um-okkur", element: <About /> },
      { path: "hafa-samband", element: <Contact /> },
      { path: "*", element: <ErrorPage /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
