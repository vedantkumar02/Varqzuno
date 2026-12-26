"use client";
import { usePathname } from "next/navigation";
import React from "react";
import SiteHeader from "./SiteHeader";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isfullscreenpath =
    pathname.startsWith("/workspaces/") || pathname.startsWith("/shared/");
  if (isfullscreenpath) {
    return <>{children}</>;
  }
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col pt-18">{children}</div>
    </>
  );
}
