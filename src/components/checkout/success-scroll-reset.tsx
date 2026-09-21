"use client";

import { useEffect } from "react";

export function SuccessScrollReset() {
  useEffect(() => {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  }, []);

  return null;
}