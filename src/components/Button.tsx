"use client";

import { LinkField } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
  buttonLink: LinkField | null | undefined;
  buttonText: string | null;
  className?: string;
};

export default function Button({ buttonLink, buttonText, className }: Props) {
  const router = useRouter();
  
  const baseClass = clsx(
    "rounded-xl bg-orange-600 px-5 py-4 text-center text-xl font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-orange-700 md:text-2xl",
    className,
  );

  // Check if the CMS link points to prismic.io
  const externalUrl = (buttonLink as any)?.url || "";
  const shouldRedirectToCheckout = externalUrl && typeof externalUrl === "string" && externalUrl.includes("prismic.io");

  // Handle checkout redirect with proper client-side navigation
  if (shouldRedirectToCheckout || !buttonLink) {
    return (
      <button
        className={baseClass}
        onClick={(e) => {
          e.preventDefault();
          router.push("/checkout");
        }}
      >
        {buttonText}
      </button>
    );
  }

  // Default behaviour: let PrismicNextLink handle the provided link field
  return (
    <PrismicNextLink className={baseClass} field={buttonLink}>
      {buttonText}
    </PrismicNextLink>
  );
}
