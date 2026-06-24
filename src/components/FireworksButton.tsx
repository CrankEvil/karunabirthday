import confetti from "canvas-confetti";

export default function FireworksButton() {
  const launch = () => {

    const duration = 5000;

    const end = Date.now() + duration;

    const frame = () => {

      confetti({
        particleCount: 5,
        spread: 70,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.6
        }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  };

  return (
    <button
      onClick={launch}
      className="
      px-8 py-4
      glass
      rounded-full"
    >
      Launch Celebration 🎆
    </button>
  );
}