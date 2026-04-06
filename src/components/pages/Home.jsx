import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-black text-white h-screen flex items-center justify-center overflow-hidden">
      
      <motion.h1
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-5xl md:text-7xl font-bold tracking-widest"
      >
        FUTURE ARCHITECTURE
      </motion.h1>

    </div>
  );
}