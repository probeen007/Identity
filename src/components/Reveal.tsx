import type { ReactNode } from "react";

// Fades in as it scrolls into view. Pure CSS scroll-driven animation (.reveal in index.css).
export const Reveal = ({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) => (
  <Tag className={`reveal ${className}`}>{children}</Tag>
);
