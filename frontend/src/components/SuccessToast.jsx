import React, { useEffect, useState } from "react";
import "./SuccessToast.css";

export default function SuccessToast({ message, email, isVisible, onClose }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setFadeOut(true);
        setTimeout(() => {
          onClose();
        }, 500);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className={`success-toast ${fadeOut ? "fade-out" : ""}`}>
      <div className="toast-content">
        <div className="toast-icon">✓</div>
        <div className="toast-message">
          <h3>{message}</h3>
          <p>Email: <strong>{email}</strong></p>
          <p style={{ fontSize: "12px", marginTop: "6px", opacity: 0.8 }}>
            Admin Contact: <strong>admin@education.com</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
