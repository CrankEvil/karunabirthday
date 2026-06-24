export default function RosePetals() {
  const petals = Array.from({ length: 20 });

  return (
    <>
      {petals.map((_, i) => (
        <div
          key={i}
          className="fixed text-pink-300 text-xl animate-bounce pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
        >
          🌸
        </div>
      ))}
    </>
  );
}