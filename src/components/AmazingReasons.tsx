import { amazingReasons } from "../data/birthdayData";
import FlipCard from "./FlipCard";

export default function AmazingReasons() {
  return (
    <section className="min-h-screen px-8 py-32">

      <div className="text-center mb-20">

        <h1 className="title-font text-7xl text-gradient">
          18 Reasons You Are Amazing
        </h1>

        <p className="text-white/70 mt-4 text-xl">
          Tap a card to discover the magic.
        </p>

      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

        {amazingReasons.map((reason, index) => (
          <FlipCard
            key={index}
            title={reason}
          />
        ))}

      </div>

    </section>
  );
}
