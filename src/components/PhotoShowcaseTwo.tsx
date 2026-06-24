import { motion } from "framer-motion";

import photo from "../assets/karuna2.jpg";

export default function PhotoShowcaseTwo() {
  return (
    <section className="min-h-screen flex items-center justify-center px-8">

      <motion.div
        initial={{
          opacity: 0,
          y: 100
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 1.5
        }}
      >
        <img
          src={photo}
          alt=""
          className="w-[350px] md:w-[550px] rounded-[50px] border-4 border-pink-300"
        />

        <div className="text-center mt-10">

          <h2 className="title-font text-6xl text-gradient">
            Beautiful Soul
          </h2>

          <p className="max-w-xl mx-auto mt-4 text-white/80">
            Beauty isn't just what people see.
            It's kindness, courage, dreams and heart.
          </p>

        </div>

      </motion.div>

    </section>
  );
}