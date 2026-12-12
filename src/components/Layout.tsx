import { Outlet, ScrollRestoration } from "react-router";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/** The frame around every page. <Outlet /> is where the current page appears. */
export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
