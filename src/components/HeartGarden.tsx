import { useState } from "react";
import { heartMessages } from "../data/birthdayData";

export default function HeartGarden() {
  const [message, setMessage] = useState("");

  const hearts = Array.from({ length: 100 });

  return (
    <section className="min-h-screen py-32 px-8">

      <h1 className="title-font text-7xl text-center text-gradient mb-20">
        Heart Garden
      </h1>

      <div className="relative h-[700px]">

        {hearts.map((_, i) => (

          <button
            key={i}
            onClick={() =>
              setMessage(
                heartMessages[
                  Math.floor(
                    Math.random() *
                    heartMessages.length
                  )
                ]
              )
            }
            className="absolute text-3xl hover:scale-125 transition"
            style={{
              left: `${Math.random() * 95}%`,
              top: `${Math.random() * 90}%`
            }}
          >
            ❤️
          </button>

        ))}

      </div>

      {message && (
        <div className="glass p-6 rounded-3xl text-center">
          {message}
        </div>
      )}

    </section>
  );
}