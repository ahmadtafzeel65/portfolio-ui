// LinkedinIcon.jsx
import React from "react";

export default function LinkedinIcon({ className = "w-6 h-6", ariaLabel = "LinkedIn" }) {
  return (
    <svg
      role="img"
      aria-label={ariaLabel}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.024-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.348V9h3.415v1.561h.049c.476-.9 1.637-1.852 3.369-1.852 3.602 0 4.268 2.369 4.268 5.452v6.291zM5.337 7.433a2.062 2.062 0 110-4.125 2.062 2.062 0 010 4.125zM6.98 20.452H3.693V9h3.287v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.728v20.543C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.728C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}
