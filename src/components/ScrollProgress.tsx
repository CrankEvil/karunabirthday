import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {

    const update = () => {

      const scroll =
        window.scrollY;

      const height =
        document.body.scrollHeight -
        window.innerHeight;

      setProgress(
        (scroll / height) * 100
      );
    };

    window.addEventListener(
      "scroll",
      update
    );

    return () =>
      window.removeEventListener(
        "scroll",
        update
      );
  }, []);

  return (
    <div
      className="
      fixed
      top-0
      left-0
      h-1
      bg-pink-300
      z-50"
      style={{
        width: `${progress}%`
      }}
    />
  );
}