export default function FloatingStars() {
  const stars = Array.from({ length: 60 });

  return (
    <>
      {stars.map((_, i) => (
        <div
          key={i}
          className="fixed rounded-full bg-white animate-pulse pointer-events-none"
          style={{
            width: `${Math.random() * 4}px`,
            height: `${Math.random() * 4}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random(),
          }}
        />
      ))}
    </>
  );
}