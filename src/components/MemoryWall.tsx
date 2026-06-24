import { motion } from "framer-motion";
import { memoryNotes } from "../data/birthdayData";

export default function MemoryWall() {
  return (
    <section className="min-h-screen px-8 py-32">

      <h1 className="title-font text-7xl text-center text-gradient mb-20">
        Memory Wall
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {memoryNotes.map((note, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              rotate: -5
            }}
            whileInView={{
              opacity: 1,
              rotate: 0
            }}
            whileHover={{
              scale: 1.05,
              rotate: 2
            }}
            className="bg-yellow-100 text-black p-8 rounded-2xl shadow-2xl"
          >
            {note}
          </motion.div>
        ))}

      </div>

    </section>
  );
}