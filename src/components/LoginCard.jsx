import { useState } from "react";
import { motion } from "framer-motion";
import InputField from "./InputField";
import LoginButton from "./LoginButton";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function LoginCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, {
        email: email,
      });

      if (res.data?.accessToken) {
        localStorage.setItem("accessToken", res.data.accessToken);
        navigate("/home-page"); // redirect to home page
      } else {
        setError("Login failed");
      }
    } catch (err) {
      console.log(err);
      
      setError("Unable to login");
    }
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
        </div>
      </form>
    </motion.div>
  );
}