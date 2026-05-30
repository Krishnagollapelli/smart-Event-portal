// Badge.jsx
import React from "react";

const variants = {
  green: "badge-green",
  yellow: "badge-yellow",
  red: "badge-red",
  blue: "badge-blue",
  purple: "badge-purple",
};

export default function Badge({ label, variant = "blue" }) {
  return <span className={variants[variant] || variants.blue}>{label}</span>;
}
