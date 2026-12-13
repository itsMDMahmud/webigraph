import React from "react";

type GlassCardProps<T extends React.ElementType> = {
  as?: T;
  /** Purple light pooled around the bottom edge */
  glow?: boolean;
  /** Lift + lighting on hover */
  interactive?: boolean;
  className?: string;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Reusable liquid-glass surface (see `.glass` in globals.css). */
export function GlassCard<T extends React.ElementType = "div">({
  as,
  glow = false,
  interactive = false,
  className = "",
  children,
  ...rest
}: GlassCardProps<T>) {
  const Component = (as || "div") as React.ElementType;
  return (
    <Component
      className={`glass ${glow ? "glow-bottom overflow-hidden" : ""} ${
        interactive ? "glass-hover hover:-translate-y-1.5" : ""
      } ${className}`}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}

