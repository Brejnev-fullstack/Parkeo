"use client";

import { useId } from "react";
import "./Input.css";

export default function Input({
  label,
  type = "text",
  placeholder = "",
  value = "",
  onChange,
  error,
  disabled = false,
}) {
  const generatedId = useId();
  const inputId = `input-${generatedId}`;
  const errorId = `${inputId}-error`;

  return (
    <div className="input-group">
      <label className="input-label" htmlFor={inputId}>
        {label}
      </label>

      <input
        id={inputId}
        className={`input-field ${error ? "input-field--error" : ""}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />

      {error && (
        <p id={errorId} className="input-error">
          {error}
        </p>
      )}
    </div>
  );
}
