import { motion } from "framer-motion";

import photo from "../assets/karuna1.jpg";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 text-center">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1.5
        }}
        className="relative"
      >
        <img
          src={photo}
          alt="Karuna"
          className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-yellow-300 shadow-2xl"
        />

        <div className="absolute inset-0 rounded-full animate-pulse border border-pink-300" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1
        }}
        className="title-font text-6xl md:text-8xl mt-10 text-gradient"
      >
        Happy 18th Birthday
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1.5
        }}
        className="text-4xl md:text-6xl mt-4 text-pink-200"
      >
        Karuna ❤️
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 2
        }}
        className="mt-6 text-xl max-w-2xl text-white/80"
      >
        18 years ago the world received something beautiful.
      </motion.p>

      <motion.button
        whileHover={{
          scale: 1.05
        }}
        className="mt-10 px-8 py-4 rounded-full glass gold-glow"
      >
        Enter Your Birthday Universe
      </motion.button>
    </section>
  );
}