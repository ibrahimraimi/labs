"use client";

import { format } from "date-and-time";
import Link from "next/link";
import { FlowerLogo } from "./flower-logo";

export function SiteHeader() {
  const currentTime = format(new Date(), "hh:mm A");

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-250 items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight underline underline-offset-2"
        >
          <FlowerLogo className="w-5 h-5 md:w-5 md:h-5 animate-spin-slow" />
          Ibrahim Raimi
        </Link>

        <div className="text-sm font-semibold underline underline-offset-2">
          • {currentTime}
        </div>
      </div>
    </header>
  );
}
