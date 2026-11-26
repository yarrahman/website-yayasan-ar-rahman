// src/components/ui/MotionButton.jsx
import { motion } from "framer-motion";

/**
 * Motion wrapper untuk <a> atau <Link>.
 * Karena <Link> adalah komponen React, kita pakai motion() untuk membungkusnya.
 */
function MotionButton({ children, className, ...rest }) {
  return (
    <motion.a
      className={className}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      {...rest}
    >
      {children}
    </motion.a>
  );
}

export default MotionButton;