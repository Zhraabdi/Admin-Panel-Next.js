"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import DashboardHeader from "@/components/DashboardHeader";
import Products from "@/components/Products";

export default function Dashboard() {
  const { state } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!state.isLoading && !state.isAuthenticated) {
      router.push("/login");
    }
  }, [state.isAuthenticated, state.isLoading, router]);

  if (!state.isAuthenticated) {
    return null; 
  }

  return (
    <div>
      <main>
        <DashboardHeader />
        <Products />
      </main>
    </div>
  );
}
