"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FizziLogo } from "./FizziLogo";
import CircleText from "./CircleText";

type Props = {};

export default function Footer({}: Props) {
  const pathname = usePathname();
  const isCheckoutPage = pathname === "/checkout";

  return (
    <footer className="bg-[#FEE832] text-[#FE6334]">
      {/* Shop Now Button Section - Hidden on checkout page */}
      {!isCheckoutPage && (
        <div className="relative mx-auto flex w-full max-w-4xl justify-center px-4 pt-8 sm:pt-12 pb-4">
          <Link
            href="/checkout"
            className="group relative inline-flex items-center gap-2 sm:gap-3 rounded-full bg-gradient-to-r from-orange-500 to-pink-600 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-xl font-black uppercase text-white shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Shop Now
            <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}
      
      <div className="relative mx-auto flex w-full max-w-4xl justify-center px-4 py-6 sm:py-10">
        <FizziLogo />
        <div className="absolute right-12 sm:right-24 top-0 size-20 sm:size-28 origin-center -translate-y-10 sm:-translate-y-14 md:size-48 md:-translate-y-28">
          <CircleText />
        </div>
      </div>
    </footer>
  );
}
