"use client";

import { usePathname } from "next/navigation";
import { Animations } from "../Animations";

/** Re-runs the reveal animations whenever the route changes. */
export function RouteAnimations() {
  const path = usePathname();
  return <Animations key={path} />;
}
