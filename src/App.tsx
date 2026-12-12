import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

// On GitHub Pages the site may live under /<repo-name>/. Vite sets BASE_URL
// from `--base` at build time ("/" locally), and the router strips it from URLs.
const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

const router = createBrowserRouter([
  {
    element: <Layout />,
    HydrateFallback: () => null,
    children: [
      { path: "/", element: <Home /> },
      // Blog pages download only when someone opens them.
      { path: "/blog", lazy: async () => ({ Component: (await import("./pages/BlogList")).BlogList }) },
      { path: "/blog/:slug", lazy: async () => ({ Component: (await import("./pages/BlogPost")).BlogPost }) },
      { path: "*", element: <NotFound /> },
    ],
  },
], { basename });

export default function App() {
  return <RouterProvider router={router} />;
}
