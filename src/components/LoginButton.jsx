import { motion } from "framer-motion";

export default function LoginButton({ loading }) {
  return (
    <motion.button
      whileHover={{
        scale: 1.04,
        boxShadow: "0 0 25px rgba(120,120,255,0.7)"
      }}
      whileTap={{ scale: 0.97 }}
      className="login-btn"
      type="submit"
    >
      {loading ? "Signing in..." : "Sign In"}
    </motion.button>
  );
}