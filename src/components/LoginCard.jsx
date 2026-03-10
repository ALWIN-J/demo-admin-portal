import { useState } from "react";
import { motion } from "framer-motion";
import InputField from "./InputField";
import LoginButton from "./LoginButton";

export default function LoginCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (email !== "admin@example.com" || password !== "admin") {
        setError("Invalid email or password");
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="login-card"
    >
      <div className="card-header">
        <h1>Admin Portal</h1>
        <p>Sign in to your dashboard</p>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <InputField
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          placeholder="Password"
          password
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <div className="error">{error}</div>}

        <LoginButton loading={loading} />

        <div className="form-footer">
          <label>
            <input type="checkbox" /> Remember me
          </label>

          <span className="forgot">Forgot password?</span>
        </div>
      </form>
    </motion.div>
  );
}