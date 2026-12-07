"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { SmoothWheelScroll } from "@/components/smooth-wheel-scroll";
import type { ReactNode } from "react";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem>
      <MotionConfig reducedMotion="user">
        <SmoothWheelScroll />
        {children}
      </MotionConfig>
    </NextThemesProvider>
  );
}
