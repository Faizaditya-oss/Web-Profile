import { useEffect, useState } from "react";


const Greeting = ({ name, role, delay = 0 }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
      }}
      className="greeting-card"
    >
      <div className="greeting-avatar">
        {name.charAt(0).toUpperCase()}
      </div>
      <div className="greeting-info">
        <h3 className="greeting-name">{name}</h3>
        <span className="greeting-role">{role}</span>
      </div>
    </div>
  );
};

export default Greeting;