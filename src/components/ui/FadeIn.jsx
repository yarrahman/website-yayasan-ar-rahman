// src/components/ui/FadeIn.jsx
import { motion } from "framer-motion";

/**
 * Fade-in + slide-up saat masuk viewport.
 * @param {number} delay - delay sebelum animasi (detik)
 * @param {string} as - tag HTML (default: div)
 */
function FadeIn({ children, delay = 0, as = "div", className, ...rest }) {
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export default FadeIn;