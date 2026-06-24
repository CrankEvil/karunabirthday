import { motion } from "framer-motion";

type Props = {
  progress: number;
};

export default function LoadingScreen({ progress }: Props) {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center"
      animate={{
        opacity: progress >= 100 ? 0 : 1
      }}
      transition={{ duration: 1 }}
    >
      <motion.h1
        className="title-font text-5xl text-pink-200 mb-8"
        animate={{
          scale: [1, 1.05, 1]
        }}
        transition={{
          repeat: Infinity,
          duration: 2
        }}
      >
        Preparing Karuna's Universe...
      </motion.h1>

      <div className="w-72 h-3 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-pink-300 to-yellow-300"
          style={{
            width: `${progress}%`
          }}
        />
      </div>

      <p className="mt-4 text-white/70 text-xl">
        {progress}%
      </p>
    </motion.div>
  );
}