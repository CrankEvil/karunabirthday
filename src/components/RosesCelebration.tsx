import { useState } from "react";
import { roseMessages } from "../data/birthdayData";

export default function RosesCelebration() {
  const [message, setMessage] = useState("");

  return (
    <section className="min-h-screen py-32 px-8">

      <h1 className="title-font text-7xl text-center text-gradient mb-20">
        18 Roses of Celebration
      </h1>

      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">

        {roseMessages.map((rose, index) => (

          <button
            key={index}
            onClick={() => setMessage(rose)}
            className="
            glass
            p-8
            rounded-full
            text-5xl
            hover:scale-110
            transition"
          >
            🌹
          </button>

        ))}

      </div>

      {message && (
        <div className="glass mt-10 p-8 rounded-3xl text-center">
          {message}
        </div>
      )}

    </section>
  );
}