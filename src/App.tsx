// FILE: src/App.tsx
import React from "react";
import { Outlet } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import Header from "@/components/layout/Header";
import { useAuth } from "@/hooks/useAuth";

export default function App() {
  const { loading } = useAuth();

  // Optional: kleiner Ladezustand, während Supabase die Session prüft
  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center text-gray-700">
        Lade&nbsp;…
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-dvh bg-gray-50 text-gray-900">
        {/* Persistenter Header für alle Seiten */}
        <Header />

        {/* Seiteninhalt: wird durch Router (Outlet) ersetzt */}
        <main className="mx-auto max-w-screen-lg px-4 py-6">
          <Outlet />
        </main>
      </div>
    </QueryClientProvider>
  );
}
