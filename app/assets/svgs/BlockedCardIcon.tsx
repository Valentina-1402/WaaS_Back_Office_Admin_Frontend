import React from "react";
import { SVGIcon } from "./TeamIcon";

const BlockedCardIcon = ({ color }: SVGIcon) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="2"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      <line x1="2" y1="10" x2="22" y2="10" stroke={color} strokeWidth="2" />
      <circle cx="6" cy="7" r="1" fill={color} />
      <circle cx="9" cy="7" r="1" fill={color} />
      <line
        x1="8"
        y1="16"
        x2="16"
        y2="16"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="8"
        y1="18"
        x2="16"
        y2="18"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default BlockedCardIcon;
