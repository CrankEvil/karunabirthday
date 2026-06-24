import { motion } from "framer-motion";

import photo from "../assets/karuna1.jpg";

export default function PhotoShowcaseOne() {
  return (
    <section className="min-h-screen flex items-center justify-center px-8">

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        whileInView={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1.5
        }}
        className="relative"
      >
        <div className="absolute -inset-8 bg-pink-500/20 blur-3xl rounded-full" />

        <img
          src={photo}
          alt=""
          className="relative w-[350px] md:w-[500px] rounded-[40px] border-4 border-yellow-300"
        />

        <div className="mt-10 text-center">

          <h2 className="title-font text-6xl text-pink-200">
            A Star Among Stars
          </h2>

          <p className="mt-4 text-white/80 max-w-xl">
            Some people enter the world quietly,
            yet leave light everywhere they go.
          </p>

        </div>

      </motion.div>

    </section>
  );
}