import type { ReactNode } from "react";
import { useLocation } from "wouter";

export default function PageFade({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div key={location} className="motion-page">
      {children}
    </div>
  );
}
