import { motion } from "framer-motion";

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex justify-center items-center py-12"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
        className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full"
      />
    </motion.div>
  );
}

export default Loader