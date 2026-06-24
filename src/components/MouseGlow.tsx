import { useEffect } from "react";

export default function MouseGlow() {
  useEffect(() => {
    const glow = document.getElementById("mouse-glow");

    const move = (e: MouseEvent) => {
      if (!glow) return;

      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div
      id="mouse-glow"
      className="
      fixed
      w-80
      h-80
      rounded-full
      pointer-events-none
      blur-[100px]
      bg-pink-400/20
      z-0"
    />
  );
}