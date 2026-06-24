import { useState } from "react";

export default function BirthdayCake() {
  const [lit, setLit] = useState(0);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center">

      <h1 className="title-font text-7xl text-gradient mb-16">
        Birthday Cake
      </h1>

      <div className="flex gap-3 mb-8 flex-wrap justify-center max-w-4xl">

        {Array.from({ length: 18 }).map((_, i) => (

          <button
            key={i}
            onClick={() => setLit(prev => prev + 1)}
            className="text-4xl"
          >
            {i < lit ? "🕯️" : "│"}
          </button>

        ))}

      </div>

      <div className="text-[180px]">
        🎂
      </div>

      {lit >= 18 && (

        <div className="text-center mt-12">

          <h2 className="text-5xl text-pink-200">
            All Candles Lit!
          </h2>

          <p className="mt-4">
            Time for the celebration...
          </p>

        </div>

      )}

    </section>
  );
}