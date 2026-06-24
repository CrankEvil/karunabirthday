import { useState } from "react";
import { motion } from "framer-motion";

export default function MagicEnvelope() {
  const [open, setOpen] = useState(false);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-8">

      <h1 className="title-font text-7xl text-gradient mb-16">
        A Letter For Karuna
      </h1>

      <motion.div
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.05 }}
        className="cursor-pointer"
      >

        {!open ? (
          <div className="relative w-80 h-52">

            <div className="absolute inset-0 bg-pink-200 rounded-xl" />

            <div
              className="absolute top-0 left-0 right-0 h-1/2 bg-pink-300"
              style={{
                clipPath:
                  "polygon(0 0,100% 0,50% 100%)"
              }}
            />

          </div>
        ) : (
          <motion.div
            initial={{
              opacity: 0,
              y: 100
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="glass max-w-3xl p-10 rounded-3xl"
          >
            <h2 className="title-font text-5xl text-pink-200 mb-6">
              Dear Karuna ❤️
            </h2>

            <p className="leading-8 text-lg">
              Today marks eighteen beautiful years of your
              journey through life.

              May your future be filled with happiness,
              unforgettable memories, endless success,
              wonderful friendships, and dreams that
              become reality.

              Never forget how special you are and how
              much light you bring into the lives of
              others.

              Happy 18th Birthday.
            </p>
          </motion.div>
        )}

      </motion.div>

      {!open && (
        <p className="mt-8 text-white/70">
          Click the envelope to open it
        </p>
      )}

    </section>
  );
}