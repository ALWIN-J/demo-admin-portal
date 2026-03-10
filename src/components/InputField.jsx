import { motion } from "framer-motion";
import { useState } from "react";

export default function InputField({
  type = "text",
  placeholder,
  value,
  onChange,
  password
}) {
  const [show, setShow] = useState(false);
  const inputType = password ? (show ? "text" : "password") : type;

  return (
    <motion.div
      whileFocusWithin={{ scale: 1.03 }}
      className="input-wrapper"
    >
      <input
        type={inputType}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="input"
      />

      {password && (
        <span
          className="toggle"
          onClick={() => setShow(!show)}
        >
          {show ? "Hide" : "Show"}
        </span>
      )}
    </motion.div>
  );
}