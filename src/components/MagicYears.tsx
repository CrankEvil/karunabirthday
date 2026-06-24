import { motion } from "framer-motion";
import { magicYears } from "../data/birthdayData";

export default function MagicYears() {
  return (
    <section className="min-h-screen px-8 py-32">

      <div className="text-center mb-20">

        <h1 className="title-font text-7xl text-gradient">
          18 Years of Magic
        </h1>

        <p className="text-white/70 mt-4 text-xl">
          One blessing for every beautiful year.
        </p>

      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

        {magicYears.map((message, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 50
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: index * 0.05
            }}
            whileHover={{
              scale: 1.05,
              rotateY: 5
            }}
            className="glass p-8 rounded-3xl gold-glow"
          >
            <h2 className="text-4xl text-pink-200 mb-4">
              Year {index + 1}
            </h2>

            <p className="text-white/80">
              {message}
            </p>

          </motion.div>
        ))}

      </div>

    </section>
  );
}