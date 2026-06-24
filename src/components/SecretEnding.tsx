import { motion } from "framer-motion";

export default function SecretEnding() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-8">

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="text-4xl mb-10"
      >
        Among billions of people...
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-4xl mb-10"
      >
        There has only ever been one Karuna.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="text-4xl mb-10"
      >
        The world became brighter the day you were born.
      </motion.p>

      <motion.h1
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="title-font text-8xl text-gradient"
      >
        For Karuna ❤️
      </motion.h1>

    </section>
  );
}