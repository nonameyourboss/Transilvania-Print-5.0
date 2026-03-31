"use client";

import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    const cursor = document.getElementById("custom-cursor");
    if (!cursor) return;

    let animFrame: number;

    const move = (e: MouseEvent) => {
      cancelAnimationFrame(animFrame);
      animFrame = requestAnimationFrame(() => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
      });
    };

    const grow = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [data-cursor-grow], .cursor-grow")
      ) {
        cursor.classList.add("cursor-large");
      } else {
        cursor.classList.remove("cursor-large");
      }
    };

    document.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", grow, { passive: true });

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", grow);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  // Rendered server-side as a plain div; JS wires it up on client
  return null;
}
