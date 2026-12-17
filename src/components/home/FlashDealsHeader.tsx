"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Flame } from "lucide-react";

export function FlashDealsHeader() {
  const [secondsLeft, setSecondsLeft] = useState(1 * 3600 + 46 * 60 + 55);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 2 * 3600));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-1 py-1 text-white">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          <Flame className="h-5 w-5 text-yellow-300" />
          <h2 className="text-xl font-black tracking-tight sm:text-2xl">
            Flash Sales
          </h2>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#BE123C] shadow-sm">
          <Clock className="h-3.5 w-3.5" />
          <span>
            {hours}h : {minutes}m : {seconds}s
          </span>
        </div>
      </div>

      <Link
        href="/shop"
        className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#141414] shadow-sm transition-transform hover:scale-105"
      >
        <span>See All</span>
        <ArrowRight className="h-3.5 w-3.5 text-[#BE123C]" />
      </Link>
    </div>
  );
}
