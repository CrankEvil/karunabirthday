import { useState } from "react";

type Props = {
  title: string;
};

export default function FlipCard({ title }: Props) {
  const [flip, setFlip] = useState(false);

  return (
    <div
      onClick={() => setFlip(!flip)}
      className="cursor-pointer h-64 perspective-[1000px]"
    >
      <div
        className={`relative w-full h-full duration-700 transform-style-preserve-3d ${
          flip ? "rotate-y-180" : ""
        }`}
      >

        <div
          className="absolute inset-0 glass rounded-3xl flex items-center justify-center backface-hidden"
        >
          <h2 className="text-3xl text-center px-4">
            {title}
          </h2>
        </div>

        <div
          className="absolute inset-0 glass rounded-3xl rotate-y-180 backface-hidden flex items-center justify-center p-6"
        >
          <p className="text-center">
            This is one of the many things that makes
            Karuna truly special.
          </p>
        </div>

      </div>
    </div>
  );
}