import React from "react";

interface InputProps {
  label?: string;
  type?: string;
  name: string;
  value: string | number;
  placeholder?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

const Input: React.FC<InputProps> = ({
  label,
  type = "text",
  name,
  value,
  placeholder,
  onChange,
}) => {
  return (
    <div style={{ marginBottom: "1rem" }}>
      {label && <label>{label}</label>}

      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        style={{
          width: "100%",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "6px",
        }}
      />
    </div>
  );
};

export default Input;