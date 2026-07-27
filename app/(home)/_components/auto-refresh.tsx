"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const AutoRefresh = () => {
  const router = useRouter();
  useEffect(() => {
    const interval = setInterval(() => {
      router.refresh();
    }, 30000);
    return () => clearInterval(interval);
  }, [router]);
  return null;
};

export default AutoRefresh;
