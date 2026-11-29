import React from "react";
import "../../css/logo.css";

// Brand mark: an M, with an orange "<" code bracket completing the K.
// Keep the paths in sync with public/favicon.svg.
export const LogoPaths = () => (
  <>
    <path
      className="logo-m"
      d="M0 64V0H13L26 19 39 0H52V64H38V23L26 40 14 23V64Z"
    />
    <path className="logo-k" d="M76 0H94L73 32 94 64H76L57 35V29Z" />
  </>
);

const Logo = ({ className = "" }) => (
  <svg
    className={`logo ${className}`}
    viewBox="0 0 94 64"
    aria-hidden="true"
    focusable="false"
  >
    <LogoPaths />
  </svg>
);

export default Logo;
