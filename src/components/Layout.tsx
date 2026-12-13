import { Outlet } from "react-router";
import { Toaster } from "sonner";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </>
  );
}
