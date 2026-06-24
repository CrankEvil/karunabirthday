import { useState } from "react";
import { constellationMessages }
from "../data/birthdayData";

export default function KarunaConstellation() {
  const [message, setMessage] =
    useState("Click a star");

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-8">

      <h1 className="title-font text-7xl text-gradient mb-20">
        The Karuna Constellation
      </h1>

      <div className="relative w-[800px] max-w-full h-[500px]">

        {constellationMessages.map(
          (star, index) => (
            <button
              key={index}
              onClick={() =>
                setMessage(star)
              }
              className="
              absolute
              w-8 h-8
              rounded-full
              bg-yellow-300
              animate-pulse
              shadow-[0_0_25px_gold]"
              style={{
                left: `${80 + index * 80}px`,
                top: `${150 + Math.sin(index) * 80}px`
              }}
            />
          )
        )}

        <svg
          className="absolute inset-0"
          width="100%"
          height="100%"
        >
          {constellationMessages
            .slice(0, -1)
            .map((_, index) => (
              <line
                key={index}
                x1={95 + index * 80}
                y1={
                  165 +
                  Math.sin(index) * 80
                }
                x2={175 + index * 80}
                y2={
                  165 +
                  Math.sin(index + 1) * 80
                }
                stroke="white"
              />
            ))}
        </svg>
      </div>

      <div className="glass p-8 rounded-3xl mt-12 text-2xl">
        {message}
      </div>

    </section>
  );
}