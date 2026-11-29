"use client";

import { biIconMap } from "@/lib/biIconMap";

function normalizeIconName(name) {
  if (!name) return "";
  return name
    .trim()
    .replace(/^bi\s+bi-|^bi\s+|^bi-/, "");
}

export default function BiIcon({ name, className, size, style, ...props }) {
  const key = normalizeIconName(name);
  const Icon = biIconMap[key];

  if (!Icon) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`BiIcon: unknown icon "${name}"`);
    }
    return null;
  }

  return (
    <Icon
      className={className}
      size={size}
      style={{ verticalAlign: "-0.125em", ...style }}
      {...props}
    />
  );
}

export { normalizeIconName };
