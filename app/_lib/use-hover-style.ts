"use client";

import * as React from "react";

let injected = false;

export function useHoverStyle() {
  React.useEffect(() => {
    if (injected) return;
    injected = true;
    const style = document.createElement("style");
    style.textContent = `
      input[data-hover-red]:hover,
      button[data-hover-red]:hover {
        border-color: #ea2804 !important;
      }
    `;
    document.head.appendChild(style);
  }, []);
}
