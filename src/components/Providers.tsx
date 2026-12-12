"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { SmoothScroll } from "./SmoothScroll";

/** Client-side providers: honours the visitor's reduced-motion setting for every animation. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>{children}</SmoothScroll>
    </MotionConfig>
  );
}

