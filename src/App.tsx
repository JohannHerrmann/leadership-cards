import { Outlet } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import CookieBanner from "@/components/CookieBanner";

export default function App() {
  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <Header />
      <main id="main" className="mx-auto max-w-5xl p-4">
        <Outlet />
      </main>
      {/* <CookieBanner /> */}
    </div>
  );
}
