"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Protected({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("userData");
    const token = userData ? JSON.parse(userData).token : null;
    const shouldRedirect = !token;
    if (shouldRedirect) {
      router.push("/login");
    }
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 0);
    return () => clearTimeout(timeoutId);
  }, [router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        Checking credentials...
      </div>
    );
  }

  const userData = typeof window !== "undefined" ? localStorage.getItem("userData") : null;
  const token = userData ? JSON.parse(userData).token : null;
  return token ? <>{children}</> : null;
}
