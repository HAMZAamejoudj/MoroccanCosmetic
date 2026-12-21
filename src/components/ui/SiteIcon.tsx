import React from "react";

export type SiteIconName =
  | "argan-oil"
  | "botanical-oil"
  | "certified"
  | "cream-jar"
  | "cruelty-free"
  | "facial-spa"
  | "fast-quote"
  | "formulation-lab"
  | "low-moq"
  | "organic"
  | "private-label-bottles"
  | "quality-verified"
  | "skin-care";

interface SiteIconProps {
  name: SiteIconName;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}

/**
 * Renders a custom monochrome SVG icon from `/public/icons/` using CSS masking
 * so it inherits the active Tailwind `text-*` color cleanly.
 */
export function SiteIcon({
  name,
  className = "w-6 h-6",
  "aria-hidden": ariaHidden = true,
}: SiteIconProps) {
  const src = `/icons/${name}.svg`;
  return (
    <span
      aria-hidden={ariaHidden}
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
