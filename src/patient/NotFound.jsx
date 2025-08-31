import { motion, AnimatePresence } from "framer-motion";
const NotFound = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="flex justify-center items-center h-[70vh]"
  >
    <motion.div
      className="text-center p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 max-w-md"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <motion.div
        className="text-7xl mb-4"
        initial={{ rotateY: 0 }}
        animate={{ rotateY: 360 }}
        transition={{ duration: 1.5 }}
      >
        😕
      </motion.div>
      <h2 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-200">
        No User Found
      </h2>
      <p className="text-gray-600 dark:text-gray-400">
        We couldn't find the profile you're looking for. Please check the URL or
        go back to the homepage.
      </p>
    </motion.div>
  </motion.div>
);
export default NotFound;
