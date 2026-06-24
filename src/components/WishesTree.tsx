import { useState } from "react";
import { wishesTree } from "../data/birthdayData";

export default function WishesTree() {
  const [selected, setSelected] = useState("");

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-8">

      <h1 className="title-font text-7xl text-gradient mb-16">
        18 Wishes Tree
      </h1>

      <div className="relative w-[700px] max-w-full h-[700px]">

        <div
          className="absolute bottom-0 left-1/2
          -translate-x-1/2
          w-16 h-56 bg-amber-700 rounded-full"
        />

        {wishesTree.map((wish, index) => {
          const angle =
            (index / 18) * Math.PI * 2;

          const x =
            Math.cos(angle) * 250;

          const y =
            Math.sin(angle) * 200;

          return (
            <button
              key={index}
              onClick={() => setSelected(wish)}
              className="absolute w-16 h-16 rounded-full
              bg-green-400 shadow-lg animate-pulse"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(40% + ${y}px)`
              }}
            />
          );
        })}
      </div>

      {selected && (
        <div className="glass p-8 rounded-3xl mt-8">
          {selected}
        </div>
      )}

    </section>
  );
}