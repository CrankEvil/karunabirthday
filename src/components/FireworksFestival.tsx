import Confetti from "react-confetti";

export default function FireworksFestival() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center">

      <Confetti />

      <h1 className="title-font text-[80px] md:text-[140px] text-center text-gradient">
        HAPPY 18TH
      </h1>

      <h2 className="title-font text-[60px] md:text-[100px] text-pink-200">
        KARUNA ❤️
      </h2>

      <div className="mt-12 text-5xl">
        🎆 ✨ 🎇 🌸 💖 🎉
      </div>

    </section>
  );
}