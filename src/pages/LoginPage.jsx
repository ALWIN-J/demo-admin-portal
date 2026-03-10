import { motion } from "framer-motion";
import LoginCard from "../components/LoginCard";

export default function LoginPage() {
  return (
    <div className="login-page">

      <motion.div
        animate={{ y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="blob blob1"
      />

      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ repeat: Infinity, duration: 12 }}
        className="blob blob2"
      />

      <LoginCard />
    </div>
  );
}